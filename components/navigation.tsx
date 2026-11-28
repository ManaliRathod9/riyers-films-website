'use client';
import {useEffect,useRef,useState} from 'react';
import {usePathname} from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import {Menu,X,ArrowUpRight} from 'lucide-react';
import {nav} from '@/data/content';
export function Navigation(){
 const path=usePathname();const [open,setOpen]=useState(false); const [scrolled,setScrolled]=useState(false); const toggle=useRef<HTMLButtonElement>(null);
 useEffect(()=>{const scroll=()=>setScrolled(window.scrollY>30);scroll();window.addEventListener('scroll',scroll,{passive:true});return()=>window.removeEventListener('scroll',scroll)},[]);
 useEffect(()=>{
  if(!open)return;
  const menu=document.getElementById('primary-navigation');
  const closeButton=toggle.current;
  const body=document.body;
  const previousOverflow=body.style.overflow;
  const desktop=window.matchMedia('(min-width: 701px)');
  const items=[...(menu?.querySelectorAll<HTMLAnchorElement>('a')??[]),closeButton].filter(item=>item!==null);
  body.style.overflow='hidden';
  items[0]?.focus();
  const closeOnDesktop=()=>{if(desktop.matches)setOpen(false)};
  const handleKey=(event:KeyboardEvent)=>{
   if(event.key==='Escape'){setOpen(false);return}
   if(event.key!=='Tab')return;
   const index=items.findIndex(item=>item===document.activeElement);
   if(index===-1||(event.shiftKey?index===0:index===items.length-1)){
    event.preventDefault();
    items[event.shiftKey?items.length-1:0]?.focus();
   }
  };
  desktop.addEventListener('change',closeOnDesktop);
  window.addEventListener('keydown',handleKey);
  return()=>{
   body.style.overflow=previousOverflow;
   desktop.removeEventListener('change',closeOnDesktop);
   window.removeEventListener('keydown',handleKey);
   if(!desktop.matches)closeButton?.focus();
  };
 },[open]);
 return <header className={`site-header ${scrolled||open?'solid':''}`}><Link href="/" aria-label="Riyers Films home" className="brand"><Image src="/assets/official-logo.png" width={362} height={164} alt="Riyers Films" priority/></Link><nav id="primary-navigation" className={open?'open':''} aria-label="Primary navigation">{nav.map(([name,url])=><Link key={url} href={url} onClick={()=>setOpen(false)} aria-current={path===url||(url==='/films'&&path.startsWith('/films/'))?'page':undefined}>{name}</Link>)}</nav><Link href="/contact" className="collaborate-link">Let’s collaborate <ArrowUpRight size={17} aria-hidden="true"/></Link><button ref={toggle} type="button" className="menu-toggle icon-button" aria-expanded={open} aria-controls="primary-navigation" aria-label={open?'Close navigation':'Open navigation'} onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button></header>
}
