const assert = require('node:assert/strict')
const fs = require('node:fs'), path = require('node:path'), ts = require('typescript'), Module = require('node:module')
const { NextRequest } = require('next/server')
const root = path.resolve(__dirname, '..')
const base = 'https://dyasse.com', secret = 'unit-fixture-secret-only-000000000000000000'
const user = { id: '11111111-1111-4111-8111-111111111111', email: 'fixture@example.invalid' }
const sessionId = '22222222-2222-4222-8222-222222222222'
const otherId = '33333333-3333-4333-8333-333333333333'
const token = (sub = user.id, sid = sessionId, exp = Date.now()/1000 + 3600) => ['eyJhbGciOiJub25lIn0', Buffer.from(JSON.stringify({ sub, session_id:sid, exp })).toString('base64url'), 'fixture'].join('.')
let access = token(), mode = 'success', calls = []
const auth = {
  signInWithPassword: async x => { calls.push(['login', x]); return mode === 'error' ? {data:{},error:{message:'PRIVATE provider detail'}} : {data:{user,session:{access_token:access}},error:null} },
  signUp: async x => { calls.push(['signup', x]); return {error:mode === 'error' ? new Error('PRIVATE') : null} },
  resetPasswordForEmail: async (email,x) => { calls.push(['request',email,x]); if(mode==='throw') throw Error('PRIVATE'); return {error: mode==='error'?new Error('PRIVATE'):null} },
  exchangeCodeForSession: async x => { calls.push(['exchange',x]); return mode === 'exchange-error' ? {data:{},error:new Error('PRIVATE')} : {data:{user,session:{access_token:access},redirectType:mode==='regular'?'magiclink':'recovery'},error:null} },
  getUser: async t => { calls.push(['verify',t]); if(mode==='throw-verify') throw Error('PRIVATE'); return {data:{user:mode==='wrong-user'?{...user,id:otherId}:mode==='wrong-email'?{...user,email:'other@example.invalid'}:user},error:null} },
  getSession: async () => ({data:{session:{access_token:access}},error:null}),
  updateUser: async x => { calls.push(['update',x]); return {error:mode==='update-error'?new Error('PRIVATE'):null} },
  signOut: async x => { calls.push(['logout',x]); return {error:null} },
}
const db = {auth}
const oldLoad = Module._load
Module._extensions['.ts'] = (m,file) => m._compile(ts.transpileModule(fs.readFileSync(file,'utf8'), {compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText,file)
Module._load = function(request,parent,isMain) {
  if(request==='server-only') return {}
  if(request==='@supabase/ssr') return {createServerClient:()=>db}
  if(request==='@/lib/supabase/server') return {createClient:async()=>db}
  if(request==='@/lib/supabase/service') return {createServiceClient:()=>({from:()=>{throw Error('unexpected write')}})}
  if(request.startsWith('@/')) return oldLoad.call(this,path.join(root,request.slice(2)+'.ts'),parent,isMain)
  return oldLoad.call(this,request,parent,isMain)
}
process.env.NEXT_PUBLIC_SUPABASE_URL='https://fixture.invalid'
process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY='fixture-only'
process.env.DYASSE_AUTH_RECOVERY_SECRET=secret
global.fetch=async()=>{ throw Error('Unexpected external call') }
const { allowedNext, originMatches, readAuthForm } = require('../lib/auth-navigation.ts')
const r = require('../lib/auth-recovery.ts')
const route = (p,m='POST') => require('../app/auth/'+p+'/route.ts')[m]
const login=route('signin'), signup=route('signup'), requestReset=route('request-password-reset'), recover=route('recovery-callback','GET'), reset=route('reset-password'), callback=route('callback','GET'), logout=route('signout')
let n=0
const check=(label,actual,expected)=>{assert.deepEqual(actual,expected,label);console.log('PASS',++n,label)}
const req=(url,body,opts={})=>new NextRequest((opts.base||base)+url,{method:body===undefined?'GET':'POST',headers:{...(opts.origin===null?{}:{origin:opts.origin||opts.base||base}),...(opts.cookie?{cookie:opts.cookie}:{}),...(opts.site?{'sec-fetch-site':opts.site}:{})},...(body===undefined?{}:{body:body instanceof URLSearchParams?body:new URLSearchParams(body)})})
const form=(email=user.email,next='/cart')=>({email,next})
const loc=x=>new URL(x.headers.get('location'))
const cookie=(response,key)=>key+'='+response.cookies.get(key).value
const count=kind=>calls.filter(x=>x[0]===kind).length
const last=kind=>calls.filter(x=>x[0]===kind).at(-1)
;(async()=>{
  for(const next of ['/cart','/product/fixture-product','/academy/register?track=knitting','/account/profile?next=%2Fcart','/admin/gumroad-sales','/support?order=TEST-123']) check('allowed '+next,allowedNext(next),next)
  for(const next of ['https://evil.invalid','//evil.invalid','/\\evil.invalid','/\t/evil.invalid','/%2f%2fevil.invalid','/%252f','/product/../cart','/product/%2e%2e/cart','/cart#x','/api/download/token','/auth/callback','/account/profile?next=%2F%2Fevil.invalid','/cart?next=%2Fbad','/cart?utm_source=x&utm_source=y','/cart?utm_source=%0A','/cart?utm_source=%zz']) check('reject '+JSON.stringify(next),allowedNext(next),'/account/orders')
  check('safe tracking',allowedNext('/product/fixture-product?utm_source=google&utm_campaign=pattern+guide'),'/product/fixture-product?utm_source=google&utm_campaign=pattern+guide')
  check('invalid fallback',allowedNext('//evil','//evil'),'/account/orders')
  for(const [origin,site,expected] of [[base,'same-origin',true],[base,'cross-site',false],['https://sub.dyasse.com','same-site',false],[base+'/','same-origin',false],[null,'same-origin',false],['null','same-origin',false]]) check('origin '+origin+' '+site,originMatches(req('/',{}, {origin,site})),expected)
  check('localhost same origin',originMatches(req('/',{},{base:'http://localhost:3000'})),true)
  check('duplicate form rejected',await readAuthForm(req('/',new URLSearchParams('email=a&email=b'))),null)
  check('oversize stream rejected',await readAuthForm(req('/',{password:'x'.repeat(9000)})),null)
  const creds={email:user.email,password:'fixture-password',next:'/cart'}
  let x=await login(req('/auth/signin',creds))
  check('login cart return',loc(x).pathname,'/cart')
  check('login preserves internal product',loc(await login(req('/auth/signin',{...creds,next:'/product/fixture-product'}))).pathname,'/product/fixture-product')
  check('login malicious fallback',loc(await login(req('/auth/signin',{...creds,next:'/\t/evil.invalid'}))).pathname,'/account/orders')
  const before=count('login')
  check('cross origin login',(await login(req('/auth/signin',creds,{origin:'https://evil.invalid'}))).status,403)
  check('no provider call for CSRF',count('login'),before)
  mode='error';x=await login(req('/auth/signin',creds));check('generic login error',loc(x).searchParams.get('error'),'credentials');check('no cache',x.headers.get('cache-control'),'private, no-store'); mode='success'
  x=await signup(req('/auth/signup',{...creds,full_name:'Fixture Name',confirm:creds.password}))
  check('signup preserves next',loc(x).searchParams.get('next'),'/cart')
  check('signup canonical email callback',last('signup')[1].options.emailRedirectTo,base+'/account/login?next=%2Fcart')
  check('signup cross origin rejected',(await signup(req('/auth/signup',creds,{origin:null}))).status,403)
  check('signout cross origin rejected',(await logout(req('/auth/signout',{}, {origin:null}))).status,403)
  mode='regular';x=await callback(req('/auth/callback?code=fixture-code&next=%2Facademy%2Fregister%3Ftrack%3Dknitting'));check('regular callback preserves Academy path',loc(x).pathname+loc(x).search,'/academy/register?track=knitting');mode='success'
  x=await callback(req('/auth/callback?code=fixture-code&next=%2Fcart'));check('generic callback rejects recovery',loc(x).pathname,'/account/forgot-password')
  x=await requestReset(req('/auth/request-password-reset',form()))
  check('reset request generic sent',loc(x).searchParams.get('status'),'sent')
  check('recovery callback exact',last('request')[2].redirectTo,base+'/auth/recovery-callback')
  check('pending is Secure/HttpOnly/Host scoped',x.cookies.get(r.RECOVERY_PENDING_COOKIE).secure&&x.cookies.get(r.RECOVERY_PENDING_COOKIE).httpOnly&&x.cookies.get(r.RECOVERY_PENDING_COOKIE).path==='/',
    true)
  let pending=cookie(x,r.RECOVERY_PENDING_COOKIE), savedCount=count('request')
  x=await requestReset(req('/auth/request-password-reset',form(),{cookie:pending}));check('cooldown avoids duplicate request',count('request'),savedCount)
  mode='error';const unknown=await requestReset(req('/auth/request-password-reset',form('unregistered@example.invalid')))
  check('unregistered response identical',unknown.headers.get('location'),x.headers.get('location'))
  mode='throw';check('thrown provider error generic',loc(await requestReset(req('/auth/request-password-reset',form()))).searchParams.get('status'),'sent')
  mode='success';check('cross origin reset request blocked',(await requestReset(req('/auth/request-password-reset',form(),{origin:'https://evil.invalid'}))).status,403)
  check('preview reset request unavailable',loc(await requestReset(req('/auth/request-password-reset',form(),{base:'https://preview.invalid'}))).searchParams.get('status'),'unavailable')
  const recoveryReq=c=>req('/auth/recovery-callback?code=fixture-code',undefined,{cookie:c})
  let exchangeCount=count('exchange')
  check('callback missing pending denied',loc(await recover(recoveryReq())).searchParams.get('status'),'expired')
  check('no exchange on missing pending',count('exchange'),exchangeCount)
  let expired=r.RECOVERY_PENDING_COOKIE+'='+r.makePending(user.email,'/cart',secret,Date.now()-1900000)
  check('callback expired pending denied',loc(await recover(recoveryReq(expired))).searchParams.get('status'),'expired')
  check('tampered pending denied',loc(await recover(recoveryReq(pending+'X'))).searchParams.get('status'),'expired')
  for(const m of ['wrong-email','wrong-user','regular','exchange-error','throw-verify']){
    mode=m; x=await recover(recoveryReq(pending));check(m+' callback denied',loc(x).searchParams.get('status'),'expired');check(m+' no grant',x.cookies.get(r.RECOVERY_GRANT_COOKIE).value,'')
  }
  mode='success';x=await recover(recoveryReq(pending));check('recovery exchange allowed',loc(x).pathname,'/account/reset-password')
  let grant=cookie(x,r.RECOVERY_GRANT_COOKIE)
  check('pending cleared after exchange',x.cookies.get(r.RECOVERY_PENDING_COOKIE).value,'')
  const pass={password:'new-fixture-password',confirm:'new-fixture-password',next:'//evil.invalid'}
  const resetReq=(c=grant,o={})=>req('/auth/reset-password',pass,{cookie:c,...o})
  check('missing grant denied',loc(await reset(resetReq(''))).searchParams.get('status'),'expired')
  check('wrong origin reset rejected',(await reset(resetReq(grant,{origin:null}))).status,403)
  check('expired grant denied',loc(await reset(resetReq(r.RECOVERY_GRANT_COOKIE+'='+r.makeGrant(user.id,sessionId,'/cart',secret,Date.now()-610000)))).searchParams.get('status'),'expired')
  let updateCount=count('update')
  access=token(user.id,otherId);check('different login session denied',loc(await reset(resetReq())).searchParams.get('status'),'expired')
  access=token(otherId);check('wrong token sub refused',loc(await reset(resetReq())).searchParams.get('status'),'expired')
  access=token(user.id,sessionId,1);check('expired provider token refused',loc(await reset(resetReq())).searchParams.get('status'),'expired')
  access=token();check('no password mutation on unauthorized attempts',count('update'),updateCount)
  x=await reset(req('/auth/reset-password',{password:'short',confirm:'short'},{cookie:grant}));check('invalid password rejected',loc(x).searchParams.get('status'),'invalid')
  mode='update-error';check('provider error generic',loc(await reset(resetReq())).searchParams.get('status'),'failed')
  mode='success';x=await reset(resetReq())
  check('successful reset login path',loc(x).pathname,'/account/login')
  check('successful reset restores checkout path from signed grant',loc(x).searchParams.get('next'),'/cart')
  check('reset clears grant',x.cookies.get(r.RECOVERY_GRANT_COOKIE).value,'')
  check('global signout requested',last('logout')[1].scope,'global')
  check('reset no referrer',x.headers.get('referrer-policy'),'no-referrer')
  console.log('TOTAL',n,'PASS; fictional provider, account, tokens and all external network disabled.')
})().catch(error=>{console.error(error);process.exitCode=1})
