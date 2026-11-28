'use client';

import {useEffect,useRef,type PointerEvent} from 'react';
import Link from 'next/link';
import {cancelFrame,frame,motion,useMotionValue,useReducedMotion} from 'motion/react';
import {Art,Button,Label} from './ui';
import {Teaser} from './video';
import {useInView,useFinePointer,usePageVisible,useHeroMotionDisabled} from './motion-environment';

export function Hero(){
 const hero=useRef<HTMLElement>(null);
 const reduced=useReducedMotion();
 const disabled=useHeroMotionDisabled();
 const finePointer=useFinePointer();
 const pageVisible=usePageVisible();
 const inView=useInView(hero,{amount:.08,margin:'-95px 0px 0px 0px'});
 const running=!reduced&&!disabled&&inView&&pageVisible;
 const clock=useRef(0);
 const cursor=useRef({x:0,y:0});
 const cursorCurrent=useRef({x:0,y:0});
 const magnetTargets=useRef([{x:0,y:0},{x:0,y:0}]);
 const panX=useMotionValue(0),panY=useMotionValue(0),scale=useMotionValue(1);
 const lightX=useMotionValue(-6),lightY=useMotionValue(0),lightOpacity=useMotionValue(.5);
 const grainX=useMotionValue(0),grainY=useMotionValue(0);
 const scrollY=useMotionValue(0),scrollOpacity=useMotionValue(.8);
 const firstX=useMotionValue(0),firstY=useMotionValue(0),secondX=useMotionValue(0),secondY=useMotionValue(0);
 // One active-time clock drives every continuous effect. Pausing freezes the
 // current frame (including pointer damping) rather than resetting transforms.
 useEffect(()=>{
  if(!running)return;
  const tick=({delta}:{delta:number})=>{
   const dt=Math.min(delta,64);
   clock.current+=dt;
   const t=clock.current/1000;
   const ease=1-Math.exp(-dt/180);
   const target=finePointer?cursor.current:{x:0,y:0};
   cursorCurrent.current.x+=(target.x-cursorCurrent.current.x)*ease;
   cursorCurrent.current.y+=(target.y-cursorCurrent.current.y)*ease;
   scale.set(1+.0225*(1-Math.cos(t*Math.PI/12)));
   panX.set(cursorCurrent.current.x*7);
   panY.set(cursorCurrent.current.y*5+Math.sin(t*Math.PI/4)*2);
   lightX.set(Math.sin(t*Math.PI/8)*12);
   lightY.set(Math.cos(t*Math.PI/11)*5);
   lightOpacity.set(.55+.18*Math.sin(t*Math.PI/7));
   const grainFrame=Math.floor(t*8);
   grainX.set((grainFrame*7%5)-2);grainY.set((grainFrame*3%5)-2);
   scrollY.set(Math.sin(t*Math.PI/1.6)*3);
   scrollOpacity.set(.7+.25*Math.sin(t*Math.PI/1.6));
   [[firstX,firstY],[secondX,secondY]].forEach(([x,y],i)=>{
    const magnetic=finePointer?magnetTargets.current[i]:{x:0,y:0};
    x.set(x.get()+(magnetic.x-x.get())*ease);y.set(y.get()+(magnetic.y-y.get())*ease);
   });
  };
  frame.update(tick,true);
  return()=>cancelFrame(tick);
 },[running,finePointer,scale,panX,panY,lightX,lightY,lightOpacity,grainX,grainY,scrollY,scrollOpacity,firstX,firstY,secondX,secondY]);
 function track(e:PointerEvent<HTMLElement>){
  if(!running||!finePointer||e.pointerType!=='mouse')return;
  const rect=e.currentTarget.getBoundingClientRect();
  cursor.current={x:(e.clientX-rect.left)/rect.width*2-1,y:(e.clientY-rect.top)/rect.height*2-1};
 }
 function magnet(e:PointerEvent<HTMLDivElement>,index:number){
  if(!running||!finePointer||e.pointerType!=='mouse')return;
  const rect=e.currentTarget.getBoundingClientRect();
  magnetTargets.current[index]={x:Math.max(-4,Math.min(4,(e.clientX-rect.left-rect.width/2)*.07)),y:Math.max(-3,Math.min(3,(e.clientY-rect.top-rect.height/2)*.12))};
 }
 return <section ref={hero} className={`hero cinematic-hero ${!running?'motion-paused':''}`} data-motion={running?'running':'paused'} onPointerMove={track} onPointerLeave={()=>{cursor.current={x:0,y:0};magnetTargets.current=[{x:0,y:0},{x:0,y:0}]}}>
  <motion.div className="hero-parallax" style={{x:panX,y:panY,scale}}><Art src="/assets/banner-diplopiia.webp" alt="Original Diplopiia cinematic artwork" className="hero-art" priority sizes="100vw"/></motion.div>
  <div className="hero-shade"/>
  <motion.div className="hero-atmosphere" aria-hidden="true" style={{x:lightX,y:lightY,opacity:lightOpacity}}/>
  <div className="hero-vignette" aria-hidden="true"/>
  <motion.div className="hero-grain" aria-hidden="true" style={{x:grainX,y:grainY}}/>
  <div className="hero-copy"><Label>Independent film production studio</Label><h1><span className="hero-line"><span>Cinema beyond</span></span><span className="hero-line"><span>the <em>obvious.</em></span></span></h1><p>Human stories. Unspoken truths. Distinctive cinema.</p><div className="actions">
   <motion.div className="hero-action" style={{x:firstX,y:firstY}} onPointerMove={e=>magnet(e,0)} onPointerLeave={()=>{magnetTargets.current[0]={x:0,y:0}}}><Button href="/films">Explore our films</Button></motion.div>
   <motion.div className="hero-action" style={{x:secondX,y:secondY}} onPointerMove={e=>magnet(e,1)} onPointerLeave={()=>{magnetTargets.current[1]={x:0,y:0}}}><Teaser/></motion.div>
  </div></div>
  <div className="hero-foot"><a href="#universe" className="scroll-cue"><motion.span style={{y:scrollY,opacity:scrollOpacity}}/>Scroll to discover</a><Link href="/films/diplopiia" className="hero-credit"><span>In the frame</span><strong>DIPLOPIIA</strong><small>Psychological horror · 2026</small></Link><span className="hero-est">Riyers Films · Est. 2014</span></div>

 </section>
}
