#!/usr/bin/env node
/**
 * Safely stage Supabase image conversion. Always DRY RUN unless --apply is explicit.
 *
 * Requirements on the operator's computer:
 *  - Node >= 20
 *  - npm dependency @supabase/supabase-js (already in the site)
 *  - ImageMagick v7 `magick` binary (not installed or bundled by this script)
 *  - SUPABASE_SERVICE_ROLE_KEY kept in a secure local environment, NEVER NEXT_PUBLIC_
 *
 * Example:
 *   node scripts/optimize-supabase-images.mjs --dry-run --limit=25
 *   node scripts/optimize-supabase-images.mjs --apply --limit=10
 *
 * In --apply mode it creates PRIVATELY stored original-file backups, uploads
 * optimized WebP as a NEW key without overwriting originals, then verifies
 * HTTP 200. It DOES NOT mutate the products table directly. Instead, it writes
 * a reviewable SQL transaction to update image_url and gallery_images atomically
 * after every replacement URL has been verified. This protects the live shop.
 */
import { createClient } from '@supabase/supabase-js'
import { execFileSync } from 'node:child_process'
import { mkdtemp, readFile, writeFile, mkdir, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import path from 'node:path'

const URL_BASE='https://ouvdzdhpinteofjyccfe.supabase.co'
const URL=process.env.SUPABASE_URL||URL_BASE
const BUCKET='dyasse-product-images'
const BACKUP='dyasse-image-backups'
const ARGS=process.argv.slice(2)
const APPLY=ARGS.includes('--apply')&&!ARGS.includes('--dry-run')
const LIMIT_RAW=ARGS.find(x=>x.startsWith('--limit='))?.split('=')[1]
const LIMIT=LIMIT_RAW?Number(LIMIT_RAW):Infinity
const SIZE=180*1024
const MAX_WIDTH=1200
const QUALITY=82
const OUT=ARGS.find(x=>x.startsWith('--out='))?.slice(6)||'reports/dyasse-image-optimization'
if(LIMIT_RAW&&(!Number.isInteger(LIMIT)||LIMIT<1||LIMIT>10000))throw new Error('Invalid --limit (1..10000)')
if(APPLY&&!Number.isFinite(LIMIT))throw new Error('Safety: --apply requires an explicit --limit=N')
const KEY=process.env.SUPABASE_SERVICE_ROLE_KEY
if(!KEY)throw new Error('SUPABASE_SERVICE_ROLE_KEY not configured; do not paste it into code')
const client=createClient(URL,KEY,{auth:{autoRefreshToken:false,persistSession:false}})
const storage=client.storage

function esc(s){return "'"+String(s).replaceAll("'","''")+"'"}
function publicUrl(key){return storage.from(BUCKET).getPublicUrl(key).data.publicUrl}

async function listAll(prefix=''){
 const entries=[]
 let offset=0
 while(true){
  const {data,error}=await storage.from(BUCKET).list(prefix,{limit:100,offset,sortBy:{column:'name',order:'asc'}})
  if(error)throw new Error('Storage list failed under '+prefix+': '+error.message)
  for(const entry of data||[]){
   const key=prefix?prefix+'/'+entry.name:entry.name
   if(!entry.id){entries.push(...await listAll(key));continue}
   const bytes=Number(entry.metadata?.size||0)
   if(/\.(?:jpe?g|png|webp)$/i.test(entry.name)&&bytes>0)entries.push({key,bytes,contentType:entry.metadata?.mimetype||''})
  }
  if(!data||data.length<100)break
  offset+=100
 }
 return entries
}
async function ensurePrivateBackup(){
 const {data:all,error}=await storage.listBuckets()
 if(error)throw new Error('Cannot list backup buckets: '+error.message)
 const existing=(all||[]).find(x=>x.name===BACKUP)
 if(existing){if(existing.public)throw new Error('Backup bucket is public; refusing');return}
 const {error:createError}=await storage.createBucket(BACKUP,{public:false,fileSizeLimit:10485760})
 if(createError)throw new Error('Cannot create private backup bucket: '+createError.message)
}
async function ensureBackup(key,bytes,contentType){
 const {data,error}=await storage.from(BACKUP).download(key)
 if(!error&&data){const backupSize=(await data.arrayBuffer()).byteLength;if(backupSize!==bytes)throw new Error('Existing backup size mismatch: '+key)
  const current=await storage.from(BUCKET).download(key)
  if(current.error||!current.data)throw new Error('Cannot download original: '+key)
  const original=Buffer.from(await current.data.arrayBuffer())
  if(original.length!==bytes)throw new Error('Original size changed since backup: '+key)
  return original
 }
 const downloaded=await storage.from(BUCKET).download(key)
 if(downloaded.error||!downloaded.data)throw new Error('Original download failed: '+key)
 const body=Buffer.from(await downloaded.data.arrayBuffer())
 if(body.byteLength!==bytes)throw new Error('Original source size mismatch: '+key)
 const saved=await storage.from(BACKUP).upload(key,body,{contentType:contentType||'application/octet-stream',upsert:false})
 if(saved.error)throw new Error('Private backup failed: '+key+'; '+saved.error.message)
 return body
}
async function verifyUrl(url){
 for(let i=0;i<5;i++){
  try{
   const response=await fetch(url,{method:'HEAD',cache:'no-store',signal:AbortSignal.timeout(12000)})
   if(response.status===200)return
  }catch{}
  await new Promise(resolve=>setTimeout(resolve,1000*(i+1)))
 }
 throw new Error('Uploaded object did not return HTTP 200: '+url)
}
async function transform(item){
 const source=await storage.from(BUCKET).download(item.key)
 if(source.error||!source.data)throw new Error('Cannot download '+item.key)
 const original=Buffer.from(await source.data.arrayBuffer())
 if(original.length!==item.bytes)throw new Error('Size changed since list: '+item.key)
 const temp=await mkdtemp(path.join(tmpdir(),'dyasse-webp-'))
 try{
  const input=path.join(temp,'image-source'+path.extname(item.key))
  const result=path.join(temp,'image-result.webp')
  await writeFile(input,original)
  try{execFileSync('magick',[input,'-auto-orient','-resize',String(MAX_WIDTH)+'x'+String(MAX_WIDTH)+'>','-strip','-quality',String(QUALITY),result],{stdio:'pipe',timeout:30000})}
  catch(err){throw new Error('ImageMagick v7 conversion failed: '+item.key+'; check the magick binary')}
  const webp=await readFile(result)
  if(webp.length>=original.length*0.9) return {skip:'No meaningful size reduction'}
  return {webp}
 }finally{await rm(temp,{recursive:true,force:true})}
}
function buildSQL(replacements){
 const rows=replacements.map(r=>'('+esc(r.oldUrl)+','+esc(r.newUrl)+')').join(',\n  ')
 return `-- REVIEW THIS TRANSACTION BEFORE RUNNING IN SUPABASE SQL EDITOR.
-- Each URL below returned 200 when this manifest was created.
-- Source JPEG/PNG files are left intact; backups also exist in a private bucket.
BEGIN;
CREATE TEMP TABLE dyasse_image_rewrites(old_url text PRIMARY KEY,new_url text NOT NULL) ON COMMIT DROP;
INSERT INTO dyasse_image_rewrites(old_url,new_url) VALUES
  ${rows};
-- Preview affected catalog rows before the migration:
SELECT count(*) affected_products FROM public.products p
WHERE p.image_url IN (SELECT old_url FROM dyasse_image_rewrites)
   OR EXISTS (SELECT 1 FROM unnest(coalesce(p.gallery_images,ARRAY[]::text[])) g(url) JOIN dyasse_image_rewrites m ON m.old_url=g.url);
-- Atomic update of both image_url and ordered gallery_images per record:
UPDATE public.products p SET
 image_url=coalesce((SELECT m.new_url FROM dyasse_image_rewrites m WHERE m.old_url=p.image_url),p.image_url),
 gallery_images=CASE WHEN p.gallery_images IS NULL THEN NULL ELSE ARRAY(
   SELECT coalesce(m.new_url,g.url)
   FROM unnest(coalesce(p.gallery_images,ARRAY[]::text[])) WITH ORDINALITY g(url,ordinal)
   LEFT JOIN dyasse_image_rewrites m ON m.old_url=g.url
   ORDER BY g.ordinal
 ) END
WHERE p.image_url IN (SELECT old_url FROM dyasse_image_rewrites)
   OR EXISTS (SELECT 1 FROM unnest(coalesce(p.gallery_images,ARRAY[]::text[])) g(url) JOIN dyasse_image_rewrites m ON m.old_url=g.url);
COMMIT;
`
}
async function run(){
 const all=await listAll()
 const candidates=all.filter(x=>!x.key.endsWith('.optimized.webp')&&(x.bytes>SIZE||/\.(?:jpe?g|png)$/i.test(x.key))).sort((a,b)=>b.bytes-a.bytes).slice(0,LIMIT)
 const baseStats={mode:APPLY?'staged-upload':'dry-run',bucket:BUCKET,objectsSeen:all.length,eligible:all.filter(x=>!x.key.endsWith('.optimized.webp')&&(x.bytes>SIZE||/\.(?:jpe?g|png)$/i.test(x.key))).length,selected:candidates.length,over200KiB:all.filter(x=>x.bytes>204800).length,limit:Number.isFinite(LIMIT)?LIMIT:null,sourceImageConfig:'images.unoptimized=true (unchanged)'}
 console.log(JSON.stringify(baseStats,null,2))
 if(!APPLY){console.log('Dry-run only. NO images, database records or image URLs were modified.');return}
 await ensurePrivateBackup()
 const replacements=[],skipped=[],errors=[]
 for(const item of candidates){
  const key=/\.webp$/i.test(item.key)
   ? item.key.replace(/\.webp$/i,'.optimized.webp')
   : item.key.replace(/\.(?:jpe?g|png)$/i,'.webp')
  try{
   // First establish an independent private copy of the exact original.
   const original=await ensureBackup(item.key,item.bytes,item.contentType)
   // The transform creates a different key; existing files are NEVER overwritten.
   const converted=await transform(item)
   if(!converted.webp){skipped.push({key:item.key,reason:converted.skip});continue}
   const exists=await storage.from(BUCKET).list(path.posix.dirname(key)==='.'?'':path.posix.dirname(key),{search:path.posix.basename(key),limit:10})
   if(exists.error)throw new Error('Cannot check destination name')
   if((exists.data||[]).some(x=>x.name===path.posix.basename(key))){
    skipped.push({key:item.key,reason:'Destination already exists; no overwrite'});continue
   }
   const upload=await storage.from(BUCKET).upload(key,converted.webp,{contentType:'image/webp',cacheControl:'604800',upsert:false})
   if(upload.error)throw new Error('WebP upload failed: '+upload.error.message)
   const oldUrl=publicUrl(item.key),newUrl=publicUrl(key)
   await verifyUrl(newUrl)
   replacements.push({oldUrl,newUrl,oldBytes:original.length,newBytes:converted.webp.length,backupBucket:BACKUP})
   console.log('VERIFIED '+item.key+' '+original.length+' -> '+converted.webp.length)
  }catch(err){errors.push({key:item.key,error:err instanceof Error?err.message:'Unknown error'});console.error('HOLD '+item.key+'; '+(err instanceof Error?err.message:'Unknown error'))}
 }
 const output={...baseStats,completed:replacements.length,skipped,errors,replacements}
 await mkdir(path.dirname(OUT),{recursive:true})
 await writeFile(OUT+'.json',JSON.stringify(output,null,2))
 if(replacements.length)await writeFile(OUT+'.review.sql',buildSQL(replacements))
 console.log('Wrote '+OUT+'.json'+(replacements.length?' and '+OUT+'.review.sql':''))
 console.log('IMPORTANT: No product database URLs were changed. Review and apply SQL transaction separately.')
 if(errors.length)process.exitCode=1
}
run().catch(e=>{console.error(e.message);process.exitCode=1})
