import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { allowedNext } from '@/lib/customer'
export const dynamic='force-dynamic'
export const runtime='nodejs'
export async function GET(request:NextRequest){
 const code=request.nextUrl.searchParams.get('code')
 const next=allowedNext(request.nextUrl.searchParams.get('next'),'/academy')
 if(!code||code.length>800)return NextResponse.redirect(new URL('/academy/join?status=unavailable',request.url))
 const supabase=await createClient()
 const {error}=await supabase.auth.exchangeCodeForSession(code)
 if(error)return NextResponse.redirect(new URL('/academy/join?status=unavailable',request.url))
 return NextResponse.redirect(new URL(next,request.url))
}
