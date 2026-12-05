import { NextRequest,NextResponse } from 'next/server'
import { originMatches } from '@/lib/customer'
import { academyIdentity } from '@/lib/academy-access'
import { createServiceClient } from '@/lib/supabase/service'
import { findLesson,isCraft } from '@/lib/academy-course'
export const dynamic='force-dynamic'
export const runtime='nodejs'
export async function POST(req:NextRequest){
 if(!originMatches(req))return NextResponse.json({error:'Invalid origin'},{status:403})
 if(Number(req.headers.get('content-length')||0)>2000)return NextResponse.json({error:'Request too large'},{status:413})
 const form=await req.formData().catch(()=>null)
 const track=String(form?.get('track')||'')
 const slug=String(form?.get('lesson_slug')||'')
 if(!isCraft(track)||!findLesson(track,slug))return NextResponse.json({error:'Invalid lesson'},{status:400})
 const access=await academyIdentity(track)
 if(!access.user)return NextResponse.redirect(new URL('/account/login?next='+encodeURIComponent('/academy/'+track),req.url),{status:303})
 if(!access.verified)return NextResponse.redirect(new URL('/academy/register?track='+track,req.url),{status:303})
 const db=createServiceClient()
 const {error}=await db.from('academy_progress').upsert({user_id:access.user.id,track,lesson_slug:slug,completed_at:new Date().toISOString()},{onConflict:'user_id,track,lesson_slug'})
 if(error)return NextResponse.json({error:'Unable to save progress'},{status:503})
 return NextResponse.redirect(new URL('/academy/'+track+'/lessons/'+slug,req.url),{status:303})
}
