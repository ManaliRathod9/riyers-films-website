'use client';

import {useEffect,useState,useSyncExternalStore,type RefObject} from 'react';

const subscribeVisibility=(notify:()=>void)=>{
 document.addEventListener('visibilitychange',notify);
 return()=>document.removeEventListener('visibilitychange',notify);
};
const isPageVisible=()=>document.visibilityState==='visible';
const serverVisible=()=>true;
export function usePageVisible(){return useSyncExternalStore(subscribeVisibility,isPageVisible,serverVisible)}

const subscribePointer=(notify:()=>void)=>{
 const media=window.matchMedia('(hover: hover) and (pointer: fine)');
 media.addEventListener('change',notify);
 return()=>media.removeEventListener('change',notify);
};
const hasFinePointer=()=>window.matchMedia('(hover: hover) and (pointer: fine)').matches;
const serverPointer=()=>false;
export function useFinePointer(){return useSyncExternalStore(subscribePointer,hasFinePointer,serverPointer)}

const motionKey='riyers-hero-motion-disabled';
const subscribeMotion=(notify:()=>void)=>{window.addEventListener('riyers-motion-change',notify);return()=>window.removeEventListener('riyers-motion-change',notify)};
const motionDisabled=()=>{try{return localStorage.getItem(motionKey)==='true'}catch{return false}};
export function useHeroMotionDisabled(){return useSyncExternalStore(subscribeMotion,motionDisabled,()=>false)}
export function setHeroMotionDisabled(value:boolean){try{localStorage.setItem(motionKey,String(value))}catch{}window.dispatchEvent(new Event('riyers-motion-change'))}

// Viewport observation only gates decorative motion. Missing browser support
// leaves the page rendered and the viewport-dependent motion paused.
export function useInView(ref:RefObject<Element|null>,{amount,margin}:{amount:number; margin?:string}){
 const [visible,setVisible]=useState(false);
 useEffect(()=>{
  const element=ref.current;
  if(!element||typeof IntersectionObserver!=='function')return;
  const observer=new IntersectionObserver(([entry])=>setVisible(entry.isIntersecting),{threshold:amount,rootMargin:margin});
  observer.observe(element);
  return()=>observer.disconnect();
 },[ref,amount,margin]);
 return visible;
}
