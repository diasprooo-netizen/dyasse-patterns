import 'server-only'

type StripeSession={
 id:string
 url?:string | null
 mode:string
 status:string
 setup_intent?:string | null
 customer_details?:{email?:string | null} | null
 customer_email?:string | null
 metadata?: Record<string,string> | null
}
type StripeSetupIntent={id:string;status:string}
function secret(){return process.env.STRIPE_SECRET_KEY || ''}
export function academyCardVerificationReady(){
  // Production must never accept Stripe test cards as course eligibility proof.
  return process.env.VERCEL_ENV==='production'
    ? /^sk_live_/.test(secret())
    : /^sk_(?:live|test)_/.test(secret())
}
async function stripeFetch<T>(path:string,options?:{method?:'POST';body?:URLSearchParams}):Promise<T>{
 const key=secret()
 if(!academyCardVerificationReady()) throw new Error('Card verification is not configured')
 const response=await fetch('https://api.stripe.com/v1/'+path,{
   method:options?.method||'GET',
   headers:{authorization:'Bearer '+key,...(options?.body?{'content-type':'application/x-www-form-urlencoded'}:{})},
   body:options?.body?.toString(),
   cache:'no-store',
   signal:AbortSignal.timeout(18000),
 })
 const body=await response.json().catch(()=>null)
 if(!response.ok||!body)throw new Error('Stripe session could not be verified')
 return body as T
}

/**
 * Stripe Checkout setup mode collects a card without creating a course charge.
 * NEVER capture PAN, CVC or expiry in Dyasse forms, DB or server logs.
 */
export async function createAcademyCardSetup(args:{userId:string;email:string;name:string;track:'crochet'|'knitting';origin:string}){
 const params=new URLSearchParams()
 params.set('mode','setup')
 params.set('payment_method_types[0]','card')
 params.set('customer_email',args.email)
 params.set('client_reference_id',args.userId)
 params.set('metadata[user_id]',args.userId)
 params.set('metadata[track]',args.track)
 params.set('metadata[full_name]',args.name)
 params.set('success_url',args.origin+'/academy/complete?session_id={CHECKOUT_SESSION_ID}')
 params.set('cancel_url',args.origin+'/academy/register?track='+encodeURIComponent(args.track)+'&cancel=1')
 const session=await stripeFetch<StripeSession>('checkout/sessions',{method:'POST',body:params})
 if(!session.url||!session.url.startsWith('https://checkout.stripe.com/'))throw new Error('Invalid checkout URL')
 return session.url
}
export async function verifyAcademyCardSetup(sessionId:string){
 if(!/^cs_(?:test_|live_)?[a-zA-Z0-9_]{8,180}$/.test(sessionId))throw new Error('Invalid checkout session')
 const session=await stripeFetch<StripeSession>('checkout/sessions/'+encodeURIComponent(sessionId))
 if(session.mode!=='setup'||session.status!=='complete'||!session.setup_intent)throw new Error('Incomplete card setup')
 const intent=await stripeFetch<StripeSetupIntent>('setup_intents/'+encodeURIComponent(session.setup_intent))
 if(intent.status!=='succeeded')throw new Error('Card setup is not complete')
 return session
}
