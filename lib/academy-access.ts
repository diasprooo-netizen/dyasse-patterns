import 'server-only'
import { customerIdentity } from '@/lib/customer'
import { createServiceClient } from '@/lib/supabase/service'
import type { Craft } from '@/lib/academy-course'

export async function academyIdentity(track:Craft) {
  const me=await customerIdentity()
  if (!me) return {user:null,verified:false}
  const db=createServiceClient()
  const {data,error}=await db.from('academy_enrollments')
    .select('status').eq('user_id',me.id).eq('track',track).maybeSingle()
  if(error) throw new Error('Academy access is temporarily unavailable')
  return {user:me,verified:data?.status==='verified'}
}

export async function academyProgress(userId:string,track:Craft):Promise<Set<string>>{
  const db=createServiceClient()
  const {data,error}=await db.from('academy_progress')
    .select('lesson_slug').eq('user_id',userId).eq('track',track)
  if(error) throw new Error('Academy progress is temporarily unavailable')
  return new Set((data||[]).map(row=>String(row.lesson_slug)))
}
