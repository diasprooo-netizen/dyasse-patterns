import type { ReactNode } from 'react'
/** A clearly disclosed, deliberately opt-in link for *verified* compensated partnerships only. */
export function ExternalPartnerLink({href,children,label='Sponsored link'}:{href:string;children:ReactNode;label?:string}){
 const url=new URL(href)
 if(url.protocol!=='https:')throw new Error('Partner links must use HTTPS')
 return <span className="inline-flex flex-col gap-1">
  <a href={href} target="_blank" rel="sponsored noopener noreferrer" className="font-semibold text-[#87546B] underline underline-offset-4">{children}<span className="sr-only"> (paid external link opens in new tab)</span></a>
  <span className="text-[11px] font-medium text-[#867D72]">{label} · We may earn a commission. Your price is not increased by Dyasse.</span>
 </span>
}
