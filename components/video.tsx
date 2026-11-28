'use client';
import {useRef,useState} from 'react';
import {Play,X} from 'lucide-react';
export function Teaser({label='Watch Diplopiia teaser'}:{label?:string}){
 const dialog=useRef<HTMLDialogElement>(null);const video=useRef<HTMLVideoElement>(null);const trigger=useRef<HTMLButtonElement>(null);const [loaded,setLoaded]=useState(false);
 function close(){dialog.current?.close();video.current?.pause();setLoaded(false);trigger.current?.focus()}
 return <><button ref={trigger} className="button secondary" onClick={()=>{setLoaded(true);dialog.current?.showModal()}} aria-haspopup="dialog"><Play size={15} fill="currentColor"/>{label}</button><dialog ref={dialog} className="video-dialog" aria-labelledby="teaser-title" onCancel={e=>{e.preventDefault();close()}} onClick={e=>{if(e.target===e.currentTarget)close()}} onClose={()=>{video.current?.pause();setLoaded(false);trigger.current?.focus()}}><div className="dialog-top"><h2 id="teaser-title">Diplopiia · Official teaser</h2><button onClick={close} className="icon-button" aria-label="Close teaser"><X/></button></div>{loaded&&<video ref={video} controls playsInline preload="metadata" poster="/assets/banner-diplopiia.webp"><source src="/videos/diplopiia-teaser.mp4" type="video/mp4"/>Your browser does not support HTML5 video.</video>}<a className="text-link" href="/videos/diplopiia-teaser.mp4">Open original video</a></dialog></>
}
