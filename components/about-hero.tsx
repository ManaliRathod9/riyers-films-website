'use client';

import Image from 'next/image';
import {motion,useMotionValue,useReducedMotion,useSpring} from 'motion/react';
import {useRef,type PointerEvent} from 'react';
import {useInView,useHeroMotionDisabled,usePageVisible} from './motion-environment';

export function AboutHero(){
 const hero=useRef<HTMLElement>(null);
 const reduced=useReducedMotion(),rawX=useMotionValue(0),rawY=useMotionValue(0),x=useSpring(rawX,{stiffness:48,damping:24}),y=useSpring(rawY,{stiffness:48,damping:24});
 const visible=useInView(hero,{amount:.05}),pageVisible=usePageVisible(),motionDisabled=useHeroMotionDisabled();
 const running=visible&&pageVisible&&!motionDisabled&&!reduced;
 function move(event:PointerEvent<HTMLElement>){if(!running||event.pointerType!=='mouse'||!window.matchMedia('(pointer:fine)').matches)return;const r=event.currentTarget.getBoundingClientRect();rawX.set(((event.clientX-r.left)/r.width-.5)*-11);rawY.set(((event.clientY-r.top)/r.height-.5)*-7)}
 function reset(){rawX.set(0);rawY.set(0)}
 return <section ref={hero} className="about-hero" aria-labelledby="about-hero-title" data-motion-paused={!running} onPointerMove={move} onPointerLeave={reset}>
  <motion.div className="about-hero-image-wrap" initial={reduced?false:{opacity:0,clipPath:'inset(0 0 0 35%)'}} animate={{opacity:1,clipPath:'inset(0 0 0 0%)'}} transition={{duration:reduced?0:1.25,ease:[.22,1,.36,1]}} style={{x,y}}>
   <motion.div className="about-hero-image" initial={reduced?false:{filter:'blur(7px)'}} animate={{filter:'blur(0px)'}} transition={{filter:{duration:reduced?0:1.4,ease:'easeOut'}}}><Image src="/assets/about-cinema-camera-uday-veeru.jpg" alt="Cinema camera close-up in warm light with a softly blurred background" fill priority sizes="(max-width: 700px) 100vw, 64vw"/></motion.div>
  </motion.div>
  <div className="about-hero-ambient" aria-hidden="true"/><div className="about-hero-shade" aria-hidden="true"/><div className="about-hero-grain" aria-hidden="true"/><div className="about-viewfinder" aria-hidden="true"><i/><i/><i/><i/></div><span className="about-year" aria-hidden="true">2014</span>
  <motion.div className="about-hero-copy" initial="hidden" animate="visible" variants={{hidden:{},visible:{transition:{staggerChildren:reduced?0:.14,delayChildren:reduced?0:.15}}}}>
   <motion.p className="eyebrow" variants={{hidden:{opacity:0,y:14},visible:{opacity:1,y:0}}} transition={{duration:reduced?0:.7}}>Mumbai · Established 2014</motion.p>
   <h1 id="about-hero-title"><span className="about-title-line"><motion.span variants={{hidden:{y:'110%',opacity:0},visible:{y:0,opacity:1}}} transition={{duration:reduced?0:.9,ease:[.22,1,.36,1]}}>Behind</motion.span></span><span className="about-title-line"><motion.em variants={{hidden:{y:'110%',opacity:0},visible:{y:0,opacity:1}}} transition={{duration:reduced?0:.9,ease:[.22,1,.36,1]}}>the stories.</motion.em></span></h1>
  </motion.div>
  <a className="about-scroll" href="#about-story"><span>Meet the studio</span><i aria-hidden="true"/></a>
 </section>;
}
