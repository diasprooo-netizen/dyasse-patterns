'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ArrowRight, BookOpen, ChevronDown, Heart, LayoutDashboard, LogOut, Menu, Search, ShoppingBag, UserRound, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { BrandMark } from '@/components/brand-mark'
import { useCart } from '@/context/CartContext'
import { useFavorites } from '@/context/FavoritesContext'

const collections=[
 {href:'/collections/crochet-patterns',label:'All crochet patterns'},
 {href:'/collections/crochet-bags',label:'Crochet bags & purses'},
 {href:'/collections/baby-shoes',label:'Baby booties'},
 {href:'/collections/amigurumi',label:'Amigurumi & plush'},
 {href:'/collections/knitting-patterns',label:'Knitting patterns'},
 {href:'/collections/beaded-bags',label:'Beaded bags'},
]
type AccountState={authenticated:boolean;isAdmin:boolean;email:string|null}

function SignOutButton(){
 return <form action="/auth/signout" method="post"><button type="submit" className="flex w-full items-center gap-2 px-4 py-3 text-left text-sm text-[#4A4540] hover:bg-[#F1EDE6]"><LogOut size={16}/> Sign out</button></form>
}
function HeaderLink({href,children,active}:{href:string;children:React.ReactNode;active?:boolean}){
 return <Link href={href} aria-current={active?'page':undefined} className={'inline-flex min-h-[48px] items-center gap-1 border-b px-2 text-[12px] font-semibold tracking-[.01em] transition-colors hover:text-[#866534] '+(active?'border-[#B08D57] text-[#866534]':'border-transparent text-[#4A4540]')}>{children}</Link>
}
export function SiteHeader(){
 const pathname=usePathname()
 const {totalItems}=useCart()
 const {ids:favorites}=useFavorites()
 const [menu,setMenu]=useState(false)
 const [account,setAccount]=useState<AccountState|null>(null)
 useEffect(()=>{
  let active=true
  const load=async()=>{try{const r=await fetch('/api/account/status',{credentials:'same-origin',cache:'no-store'});if(!r.ok)return;const state:AccountState=await r.json();if(active)setAccount(state)}catch{}}
  void load()
  const refresh=()=>void load()
  window.addEventListener('focus',refresh)
  return ()=>{active=false;window.removeEventListener('focus',refresh)}
 },[pathname])
 const accountHref=account?.isAdmin?'/admin':account?.authenticated?'/account/orders':'/account/login'
 const accountLabel=account?.isAdmin?'Manager':account?.authenticated?'My account':'Sign in'
 const activeShop=pathname==='/patterns'||pathname.startsWith('/collections/')||pathname.startsWith('/product/')
 const activeAcademy=pathname.startsWith('/academy')
 return <header className="sticky top-0 z-[70] border-b border-[#E2DCD2] bg-[#FAF8F5]/96 backdrop-blur-xl">
  <div className="mx-auto flex min-h-[80px] max-w-[1440px] items-center justify-between gap-4 px-5 sm:px-8 xl:px-12">
    <BrandMark/>
    <nav aria-label="Main navigation" className="hidden items-center gap-3 lg:flex xl:gap-6">
      <details className="group relative">
        <summary className={'flex min-h-[48px] cursor-pointer list-none items-center gap-1.5 border-b px-2 text-[12px] font-semibold transition hover:text-[#866534] '+(activeShop?'border-[#B08D57] text-[#866534]':'border-transparent text-[#4A4540]')}>Shop Patterns <ChevronDown className="group-open:rotate-180" size={14}/></summary>
        <div className="absolute left-0 top-[calc(100%+16px)] w-[290px] rounded-sm border border-[#E2DCD2] bg-white p-3 shadow-[0_22px_55px_rgba(26,23,21,.10)]">
          <Link className="mb-2 flex min-h-10 items-center justify-between border-b border-[#E8E1D7] px-3 pb-2 text-xs font-bold uppercase tracking-[.14em] text-[#866534]" href="/patterns">All digital patterns <ArrowRight size={14}/></Link>
          {collections.map(c=><Link key={c.href} href={c.href} className="block rounded-sm px-3 py-2.5 text-[13px] text-[#4A4540] transition hover:bg-[#F1EDE6] hover:text-[#1A1715]">{c.label}</Link>)}
        </div>
      </details>
      <HeaderLink href="/academy" active={activeAcademy}><span aria-hidden="true" className="mr-1 h-1.5 w-1.5 rounded-full bg-[#B08D57]"/> Dyasse Academy</HeaderLink>
      <HeaderLink href="/guides" active={pathname.startsWith('/guides')}>Pattern Guides</HeaderLink>
      <HeaderLink href="/about" active={pathname==='/about'}>Our Story</HeaderLink>
    </nav>
    <div className="hidden items-center gap-1 sm:flex xl:gap-2">
      <Link href="/search" aria-label="Search patterns" className="flex h-11 w-11 items-center justify-center text-[#4A4540] hover:text-[#866534]"><Search size={19} strokeWidth={1.6}/></Link>
      {account?.authenticated?<details className="group relative">
       <summary aria-label={accountLabel} className="flex h-11 w-11 cursor-pointer list-none items-center justify-center text-[#4A4540] hover:text-[#866534]"><UserRound size={19} strokeWidth={1.6}/></summary>
       <div className="absolute right-0 top-[calc(100%+12px)] w-60 border border-[#E2DCD2] bg-white shadow-xl">
        <p className="truncate border-b border-[#E8E1D7] px-4 py-3 text-xs text-[#82776D]">{account.email}</p>
        <Link href={accountHref} className="flex items-center gap-2 px-4 py-3 text-sm hover:bg-[#F1EDE6]"><LayoutDashboard size={16}/>{account.isAdmin?'Manager':'My account'}</Link>
        <Link href="/account/profile" className="block px-4 py-3 text-sm hover:bg-[#F1EDE6]">Profile</Link>
        <Link href="/account/orders" className="block px-4 py-3 text-sm hover:bg-[#F1EDE6]">My PDF orders</Link>
        <Link href="/support" className="block px-4 py-3 text-sm hover:bg-[#F1EDE6]">Customer support</Link>
        <SignOutButton/>
       </div>
      </details>:<Link href={accountHref} aria-label={accountLabel} className="flex h-11 w-11 items-center justify-center text-[#4A4540] hover:text-[#866534]"><UserRound size={19} strokeWidth={1.6}/></Link>}
      <Link href="/favorites" aria-label={'Favorites ('+favorites.length+')'} className="relative flex h-11 w-11 items-center justify-center text-[#4A4540] hover:text-[#866534]"><Heart size={19} strokeWidth={1.6}/>{favorites.length>0?<span className="absolute right-0 top-0.5 grid min-h-4 min-w-4 place-items-center rounded-full bg-[#866534] px-0.5 text-[9px] font-semibold text-white">{favorites.length}</span>:null}</Link>
      <Link href="/cart" aria-label={'Shopping bag ('+totalItems+')'} className="relative flex h-11 w-11 items-center justify-center text-[#4A4540] hover:text-[#866534]"><ShoppingBag size={19} strokeWidth={1.6}/>{totalItems>0?<span className="absolute right-0 top-0.5 grid min-h-4 min-w-4 place-items-center rounded-full bg-[#866534] px-0.5 text-[9px] font-semibold text-white">{totalItems}</span>:null}</Link>
    </div>
    <button type="button" aria-expanded={menu} aria-controls="site-mobile-nav" aria-label={menu?'Close menu':'Open menu'} onClick={()=>setMenu(v=>!v)} className="flex h-11 w-11 items-center justify-center border border-[#E2DCD2] text-[#1A1715] lg:hidden">{menu?<X size={22}/>:<Menu size={22}/>}</button>
  </div>
  <div id="site-mobile-nav" hidden={!menu} className="max-h-[calc(100vh-120px)] overflow-y-auto border-t border-[#E2DCD2] bg-[#FAF8F5] px-5 py-5 shadow-[0_20px_35px_rgba(26,23,21,.06)] lg:hidden">
   <nav aria-label="Mobile navigation" className="mx-auto grid max-w-5xl gap-1">
    <Link onClick={()=>setMenu(false)} href="/patterns" className="flex min-h-[48px] items-center justify-between border-b border-[#E2DCD2] text-sm font-semibold text-[#1A1715]">Shop All PDF Patterns <ArrowRight size={17}/></Link>
    <Link onClick={()=>setMenu(false)} href="/academy" className="my-2 flex min-h-[52px] items-center justify-between bg-[#1A1715] px-4 text-sm font-semibold text-[#E6CFA8]">Dyasse Academy — 6 Free Lessons <BookOpen size={18}/></Link>
    {collections.map(c=><Link key={c.href} href={c.href} onClick={()=>setMenu(false)} className="flex min-h-[45px] items-center border-b border-[#E2DCD2] py-2 text-[13px] text-[#4A4540]">{c.label}</Link>)}
    <Link href="/guides" onClick={()=>setMenu(false)} className="flex min-h-[48px] items-center justify-between text-sm font-semibold">Pattern Guides <ArrowRight size={17}/></Link>
    <Link href="/about" onClick={()=>setMenu(false)} className="flex min-h-[48px] items-center justify-between text-sm font-semibold">Our Story <ArrowRight size={17}/></Link>
    <div className="mt-4 flex flex-wrap gap-4 border-t border-[#E2DCD2] pt-4 text-sm">
      <Link href="/search" onClick={()=>setMenu(false)} className="flex items-center gap-2"><Search size={16}/>Search</Link>
      <Link href={accountHref} onClick={()=>setMenu(false)} className="flex items-center gap-2"><UserRound size={16}/>{accountLabel}</Link>
      <Link href="/favorites" onClick={()=>setMenu(false)} className="flex items-center gap-2"><Heart size={16}/>Favorites ({favorites.length})</Link>
      <Link href="/cart" onClick={()=>setMenu(false)} className="flex items-center gap-2"><ShoppingBag size={16}/>Cart ({totalItems})</Link>
    </div>
   </nav>
  </div>
 </header>
}
