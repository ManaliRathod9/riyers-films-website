'use client';

import {useEffect,useRef,useState} from 'react';
import {usePathname,useRouter} from 'next/navigation';
import {ArrowLeft} from 'lucide-react';
import styles from './back-button.module.css';

const key='riyers-previous-route';
type Visit={from:string;to:string;scroll:number};
function parent(path:string){if(path.startsWith('/films/'))return '/films';if(path.startsWith('/team/')||path.startsWith('/about/team/'))return '/about#about-team';if(path.startsWith('/awards/'))return '/awards';return '/'}
function label(url:string|null,path:string){const target=url?.split(/[?#]/)[0];if(target==='/films')return 'Back to films';if(target==='/watch')return 'Back to watch';if(target==='/awards')return 'Back to awards';if(url?.includes('#about-team'))return 'Back to team';if(!url&&path.startsWith('/films/'))return 'Back to films';if(!url&&(path.startsWith('/team/')||path.startsWith('/about/team/')))return 'Back to team';if(!url&&path.startsWith('/awards/'))return 'Back to awards';return 'Back'}
function readVisit():Visit|null{try{const v=JSON.parse(sessionStorage.getItem(key)||'null');return v&&typeof v.from==='string'&&typeof v.to==='string'&&typeof v.scroll==='number'&&v.from.startsWith('/')&&!v.from.startsWith('//')?v:null}catch{return null}}
export function BackButton(){
 const path=usePathname(),router=useRouter(),[previous,setPrevious]=useState<string|null>(null),origin=useRef<string|null>(null),restore=useRef<number|null>(null);
 useEffect(()=>{const visit=readVisit();const current=location.pathname+location.search+location.hash;const from=visit?.to===current?visit.from:null;origin.current=from;queueMicrotask(()=>setPrevious(from));if(restore.current!==null){const y=restore.current;restore.current=null;requestAnimationFrame(()=>window.scrollTo({top:y,behavior:'instant'}))}},[path]);
 useEffect(()=>{const capture=(event:MouseEvent)=>{const link=(event.target as Element)?.closest?.('a[href]') as HTMLAnchorElement|null;if(!link||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey||link.target==='_blank'||link.hasAttribute('download'))return;const next=new URL(link.href);if(next.origin!==location.origin||next.pathname===location.pathname&&next.search===location.search)return;const destination=next.pathname+next.search+next.hash;try{sessionStorage.setItem(key,JSON.stringify({from:location.pathname+location.search+location.hash,to:destination,scroll:scrollY} satisfies Visit))}catch{}};document.addEventListener('click',capture,true);const pop=()=>{const visit=readVisit();if(visit?.from===location.pathname){restore.current=visit.scroll;origin.current=null;setPrevious(null)}};window.addEventListener('popstate',pop);return()=>{document.removeEventListener('click',capture,true);window.removeEventListener('popstate',pop)}},[]);
 function back(){const visit=readVisit();const current=location.pathname+location.search+location.hash;if(visit?.to===current&&origin.current===visit.from){restore.current=visit.scroll;router.back()}else router.replace(parent(path))}
 if(path==='/')return null;
 return <div className={styles.space}><button type="button" className={styles.back} onClick={back}><span className={styles.circle} aria-hidden="true"><ArrowLeft size={19}/></span><span>{label(previous,path)}</span></button></div>
}
