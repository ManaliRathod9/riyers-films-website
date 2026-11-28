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
 useEffect(()=>{if(!open)return;const prior=document.activeElement as HTMLElement;const body=document.body;const old=body.style.overflow;body.style.overflow='hidden';const menu=document.getElementById('primary-navigation');const items=Array.from(menu?.querySelectorAll<HTMLElement>('a,button')||[]);items[0]?.focus();const trap=(e:KeyboardEvent)=>{if(e.key!=='Tab'||!items.length)return;const first=items[0],last=items[items.length-1];if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}};window.addEventListener('keydown',trap);return()=>{body.style.overflow=old;window.removeEventListener('keydown',trap);prior?.focus()}},[open]);
 useEffect(()=>{const close=(e:KeyboardEvent)=>{if(e.key==='Escape'&&open){setOpen(false);toggle.current?.focus()}};window.addEventListener('keydown',close);return()=>window.removeEventListener('keydown',close)},[open]);
 return <header className={`site-header ${scrolled||open?'solid':''}`}><Link href="/" aria-label="Riyers Films home" className="brand"><Image src="/assets/official-logo.png" width={362} height={164} alt="Riyers Films" priority/></Link><nav id="primary-navigation" className={open?'open':''} aria-label="Primary navigation">{nav.map(([name,url])=><Link key={url} href={url} onClick={()=>setOpen(false)} aria-current={path===url||(url==='/films'&&path.startsWith('/films/'))?'page':undefined}>{name}</Link>)}</nav><Link href="/contact" className="collaborate-link">Let’s collaborate <ArrowUpRight size={17} aria-hidden="true"/></Link><button ref={toggle} type="button" className="menu-toggle icon-button" aria-expanded={open} aria-controls="primary-navigation" aria-label={open?'Close navigation':'Open navigation'} onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button></header>
}
