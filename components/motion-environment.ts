'use client';

import {useSyncExternalStore} from 'react';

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
