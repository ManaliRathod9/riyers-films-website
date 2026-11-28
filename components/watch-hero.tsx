'use client';

import Image from 'next/image';
import {useInView} from 'motion/react';
import {useEffect,useRef,useState,type MouseEvent,type PointerEvent} from 'react';
import {Play,X,Maximize,Minimize} from 'lucide-react';
import {films} from '@/data/content';
import {useHeroMotionDisabled,usePageVisible} from './motion-environment';
import styles from './watch-hero.module.css';

// Preserve the original catalogue destination; only derive the player URL.
const originalUrl=films.find(f=>f.slug==='diplopiia')!.videos[1].url;
const videoId=new URL(originalUrl).pathname.slice(1);
export function WatchHero(){
 const dialog=useRef<HTMLDialogElement>(null),screenShell=useRef<HTMLDivElement>(null),frame=useRef<HTMLIFrameElement>(null),trigger=useRef<HTMLButtonElement|null>(null),art=useRef<HTMLDivElement>(null),hero=useRef<HTMLElement>(null);
 const [open,setOpen]=useState(false),[reduced,setReduced]=useState(false),[fullscreen,setFullscreen]=useState(false),[notice,setNotice]=useState('');
 const motionDisabled=useHeroMotionDisabled(),pageVisible=usePageVisible();
 const heroVisible=useInView(hero,{amount:.05});
 const motionPaused=reduced||motionDisabled||!pageVisible||!heroVisible||open;
 useEffect(()=>{const media=matchMedia('(prefers-reduced-motion: reduce)');const sync=()=>setReduced(media.matches);sync();media.addEventListener('change',sync);const full=()=>setFullscreen(document.fullscreenElement===screenShell.current);document.addEventListener('fullscreenchange',full);return()=>{media.removeEventListener('change',sync);document.removeEventListener('fullscreenchange',full)}},[]);
 function reset(){art.current?.style.setProperty('--x','0px');art.current?.style.setProperty('--y','0px')}
 function move(e:PointerEvent<HTMLElement>){if(motionPaused||e.pointerType!=='mouse')return;const r=e.currentTarget.getBoundingClientRect();art.current?.style.setProperty('--x',`${((e.clientX-r.left)/r.width-.5)*9}px`);art.current?.style.setProperty('--y',`${((e.clientY-r.top)/r.height-.5)*6}px`)}
 function show(e:MouseEvent<HTMLButtonElement>){trigger.current=e.currentTarget;setNotice('');setOpen(true);dialog.current?.showModal();reset()}
 function cleanup(){if(frame.current)frame.current.src='about:blank';setOpen(false);trigger.current?.focus()}
 function close(){if(document.fullscreenElement===screenShell.current)void document.exitFullscreen().catch(()=>{});dialog.current?.close();cleanup()}
 async function toggleFullscreen(){try{if(document.fullscreenElement)await document.exitFullscreen();else if(screenShell.current?.requestFullscreen)await screenShell.current.requestFullscreen();else setNotice('Use the video player’s fullscreen control on this browser.')}catch{setNotice('Use the video player’s fullscreen control on this browser.')}}
 return <section ref={hero} className={styles.hero} aria-labelledby="watch-title" data-watch-paused={motionPaused} onPointerMove={move} onPointerLeave={reset}>
  <div className={styles.copy}><p className="eyebrow">Your seat is waiting</p><h1 id="watch-title">Watch<br/><em>our films.</em></h1><p className={styles.description}>Discover our films, trailers and the Relatable Conversations series.</p><button className="button secondary" onClick={show} aria-haspopup="dialog" aria-controls="watch-screening"><Play size={15} fill="currentColor" aria-hidden="true"/>Watch Diplopiia teaser</button></div>
  <div className={styles.screening}><div className={styles.entrance}><div ref={art} className={styles.parallax} data-watch-parallax><div className={styles.theatre}><div className={styles.zoom} data-watch-zoom><Image src="/assets/images/watch-theatre.webp" alt="Private cinema with burgundy velvet seats, red curtains and a warmly illuminated screen" width={1200} height={630} priority unoptimized/><div className={styles.screenLight} aria-hidden="true"/><div className={styles.projector} aria-hidden="true"/></div></div></div></div><button className={styles.enter} onClick={show} aria-haspopup="dialog" aria-controls="watch-screening"><span className={styles.playCircle} aria-hidden="true"><Play size={21} fill="currentColor"/></span><span>Enter the screening</span></button></div>
  <dialog id="watch-screening" ref={dialog} className={styles.dialog} aria-labelledby="watch-screening-title" onCancel={e=>{e.preventDefault();close()}} onClose={cleanup} onClick={e=>{if(e.currentTarget===e.target)close()}}>
   <div ref={screenShell} id="watch-screen" className={styles.screenShell}><div className={styles.dialogTop}><h2 id="watch-screening-title">Diplopiia · Private screening</h2><div><button type="button" onClick={toggleFullscreen} aria-label={fullscreen?'Exit fullscreen':'Enter fullscreen'}>{fullscreen?<Minimize size={20}/>:<Maximize size={20}/>}</button><button type="button" autoFocus onClick={close} aria-label="Close screening"><X size={22}/></button></div></div>
   <div className={styles.player}>{open&&<iframe ref={frame} src={`https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0&playsinline=1`} title="Diplopiia official trailer on YouTube" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen referrerPolicy="strict-origin-when-cross-origin"/>}</div>
   <div className={styles.dialogBottom}><p role="status">{notice||'Settle in. Enjoy the screening.'}</p><a href={originalUrl} target="_blank" rel="noopener noreferrer">Watch on YouTube</a></div></div>
  </dialog>
 </section>
}
