'use client';

import Image from 'next/image';
import {AnimatePresence,motion,useInView,useMotionValue,useReducedMotion,useSpring} from 'motion/react';
import {useEffect,useRef,useState,type CSSProperties,type PointerEvent} from 'react';
import {useHeroMotionDisabled,usePageVisible} from './motion-environment';

const archiveScenes=[
 {title:'Diplopiia',src:'/assets/diplopiia-wide.webp',position:'72% 45%',ambient:'#315e86'},
 {title:'After the Sunset',src:'/assets/film-after-sunset.webp',position:'78% 42%',ambient:'#9a6849'},
 {title:'Sunderkand',src:'/assets/contact-sunderkand.webp',position:'72% 48%',ambient:'#6b795f'},
 {title:'Vaasta',src:'/assets/vaastabwposter-5-YX4WLX5z1GTbRr94.webp',position:'78% 38%',ambient:'#74828e'},
 {title:'Loop',src:'/assets/legacy/2e79a101-loopbackdrop-MHvda1sH7ftjHehy.jpg',position:'72% 45%',ambient:'#795064'},
 {title:'Relatable Conversations',src:'/assets/film-anita.webp',position:'78% 40%',ambient:'#8b6557'},
];

export function FilmsHero(){
 const [active,setActive]=useState(0);
 const hero=useRef<HTMLElement>(null),reduced=useReducedMotion(),visible=useInView(hero,{amount:.2}),pageVisible=usePageVisible();
 const motionDisabled=useHeroMotionDisabled();
 const rawX=useMotionValue(0),rawY=useMotionValue(0),x=useSpring(rawX,{stiffness:55,damping:24}),y=useSpring(rawY,{stiffness:55,damping:24});
 const running=visible&&pageVisible&&!motionDisabled&&!reduced;
 useEffect(()=>{if(!running)return;const timer=window.setTimeout(()=>setActive(i=>(i+1)%archiveScenes.length),4000);return()=>window.clearTimeout(timer)},[active,running]);
 function parallax(event:PointerEvent<HTMLElement>){if(!running||event.pointerType!=='mouse'||!window.matchMedia('(pointer:fine)').matches)return;const r=event.currentTarget.getBoundingClientRect();rawX.set(((event.clientX-r.left)/r.width-.5)*-12);rawY.set(((event.clientY-r.top)/r.height-.5)*-8)}
 function reset(){rawX.set(0);rawY.set(0)}
 const scene=archiveScenes[active];
 return <section ref={hero} className="films-hero" aria-labelledby="films-hero-title" data-scene={active} data-autoplay={running?'running':'paused'} style={{'--archive-ambient':scene.ambient} as CSSProperties} onPointerMove={parallax} onPointerLeave={reset}>
  <div className="films-hero-scenes" aria-hidden="true"><AnimatePresence initial={false}>{<motion.div key={scene.src} className="films-hero-scene" initial={reduced?false:{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} transition={{duration:reduced?0:.9,ease:'easeInOut'}} style={{x,y}}><motion.div className="films-hero-image" initial={reduced?false:{scale:1}} animate={{scale:reduced?1:1.06}} transition={{duration:4.9,ease:'linear'}}><Image src={scene.src} alt="" fill priority={active===0} sizes="100vw" style={{objectPosition:scene.position}}/></motion.div></motion.div>}</AnimatePresence></div>
  <div className="films-hero-light" aria-hidden="true"/><div className="films-hero-shade" aria-hidden="true"/><div className="films-hero-grain" aria-hidden="true"/>
  <motion.div className="films-hero-copy" initial={reduced?false:{opacity:0,y:24}} animate={{opacity:1,y:0}} transition={{duration:reduced?0:.9,ease:[.22,1,.36,1]}}><p className="eyebrow">The film archive</p><h1 id="films-hero-title">Our films.<br/><em>Your next world.</em></h1><p>We create films that question norms, provoke introspection, and bring meaningful conversations to the screen.</p></motion.div>
  <div className="films-hero-meta"><div><span>Now featuring</span><AnimatePresence mode="wait" initial={false}><motion.strong key={scene.title} initial={reduced?false:{opacity:0,y:5}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-5}} transition={{duration:reduced?0:.35}}>{scene.title}</motion.strong></AnimatePresence></div><div className="films-hero-timeline" aria-hidden="true"><i key={`${active}-${running}`} className={running?'running':''}/></div></div>
 </section>;
}
