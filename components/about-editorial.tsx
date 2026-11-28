'use client';

import Image from 'next/image';
import {ArrowUpRight} from 'lucide-react';
import {useEffect,useRef,useState,type CSSProperties,type PointerEvent} from 'react';
import {displayCopy} from '@/data/display-copy';
import {site} from '@/data/content';
import styles from './about-editorial.module.css';

const previews=[
 {image:'/assets/diplopiia-wide.webp',alt:'Original Diplopiia film artwork',caption:'Diplopiia · Original film artwork'},
 {image:'/assets/film-after-sunset.webp',alt:'Original After the Sunset artwork',caption:'After the Sunset · Original short film artwork'},
 {image:null,alt:'',caption:'Vertical Horror Stories',visual:'vertical'},
 {image:null,alt:'',caption:'Corporate Visuals',visual:'corporate'},
 {image:null,alt:'',caption:'Photography & Creative Media',visual:'photography'},
];
export function AboutEditorial(){
 const root=useRef<HTMLDivElement>(null);const [selected,setSelected]=useState(0);
 useEffect(()=>{if(!('IntersectionObserver' in window))return;const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.setAttribute('data-visible','true');observer.unobserve(e.target)}}),{threshold:.08});root.current?.querySelectorAll('[data-editorial-reveal]').forEach(e=>{e.setAttribute('data-ready','true');observer.observe(e)});return()=>observer.disconnect()},[]);
 function parallax(e:PointerEvent<HTMLElement>){if(e.pointerType!=='mouse'||matchMedia('(prefers-reduced-motion: reduce)').matches)return;const r=e.currentTarget.getBoundingClientRect();e.currentTarget.style.setProperty('--drift',`${((e.clientY-r.top)/r.height-.5)*10}px`)}
 return <div ref={root} className={styles.editorial}>
  <section id="about-story" className={styles.story} aria-labelledby="story-title" data-editorial-reveal><div className={styles.storyImage}><Image src="/assets/team-about2.webp" alt="Original Riyers Films discussion with script pages" width={1034} height={673} sizes="(max-width:700px) 90vw, 44vw"/></div><div><p className="eyebrow">The Riyers Story</p><h2 id="story-title">Behind every frame.</h2>{site.about.map(p=><p className={styles.prose} key={p}>{displayCopy(p)}</p>)}</div></section>
  <section className={styles.services} aria-labelledby="services-title" data-editorial-reveal>
   <div className={styles.serviceVisual}><p className="eyebrow">Our practice</p><h2 id="services-title">What we create.</h2><div id="service-preview" className={styles.preview} role="region" aria-label={`${site.services[selected]} preview`}>{previews.map((p,i)=><figure key={i} data-active={selected===i} aria-hidden={selected!==i} className={styles.previewLayer}>{p.image?<Image src={p.image} alt={p.alt} fill sizes="(max-width:700px) 90vw, 40vw" className={i===1?styles.contained:undefined}/>:<div className={`${styles.abstract} ${styles[p.visual!]}`} aria-hidden="true"><i/><i/><i/><i/><i/><i/></div>}<figcaption>{p.caption}</figcaption></figure>)}</div></div>
   <div className={styles.serviceList} role="group" aria-label="Choose a service">{site.services.map((s,i)=><button key={s} type="button" aria-pressed={selected===i} aria-controls="service-preview" onPointerEnter={e=>{if(e.pointerType==='mouse')setSelected(i)}} onFocus={()=>setSelected(i)} onClick={()=>setSelected(i)}><span className={styles.serviceNumber}>{String(i+1).padStart(2,'0')}</span><span>{s}</span><ArrowUpRight size={23} aria-hidden="true"/></button>)}</div>
  </section>
  <section id="about-team" className={styles.team} aria-labelledby="team-title"><header data-editorial-reveal><p className="eyebrow">The people behind the frame.</p><h2 id="team-title">The storytellers.</h2></header><div className={styles.talentGallery}>{site.team.map((p,i)=><article className={styles.profile} key={p.name} data-editorial-reveal style={{'--delay':`${i*100}ms`} as CSSProperties}><div className={styles.portrait}><Image src={p.name==='Shreya Rastogi'?'/assets/images/shreya-rastogi.webp':p.image} unoptimized alt={p.name} width={[1254,1186,1152][i]} height={[1254,1502,1203][i]} sizes="(max-width:700px) 90vw, 43vw"/></div><div className={styles.profileCopy}><h3>{p.name}</h3><p className={styles.role}>{p.role}</p><details className={styles.biography} onKeyDown={e=>{if(e.key==='Escape'&&e.currentTarget.open){e.preventDefault();e.stopPropagation();e.currentTarget.open=false;e.currentTarget.querySelector('summary')?.focus()}}}><summary><span>Read biography<span className="sr-only"> of {p.name}</span></span><ArrowUpRight size={18} aria-hidden="true"/></summary><div>{p.bio.split('\n\n').map(paragraph=><p key={paragraph}>{displayCopy(paragraph)}</p>)}<button type="button" onClick={e=>{const panel=e.currentTarget.closest('details');if(panel){panel.open=false;panel.querySelector('summary')?.focus()}}} className={styles.closeBio}>Close biography<span className="sr-only"> of {p.name}</span></button></div></details></div></article>)}</div></section>
  <section className={styles.manifesto} aria-labelledby="manifesto-title"><header><p className="eyebrow">Our way of seeing</p><h2 id="manifesto-title">The Riyers Manifesto.</h2></header>{site.vision.map((v,i)=><article key={v.title} className={styles.statement} data-editorial-reveal onPointerMove={parallax} onPointerLeave={e=>e.currentTarget.style.setProperty('--drift','0px')}><div className={styles.manifestoImage}><Image src={i===0?'/assets/diplopiia-wide.webp':'/assets/avtar-gill.webp'} alt={i===0?'Original Diplopiia film artwork':'Avtar Gill at the beach in original After the Sunset imagery'} fill sizes="(max-width:700px) 100vw, 60vw"/></div><div className={styles.projector} aria-hidden="true"/><div className={styles.statementCopy}><p className="eyebrow">{v.label}</p><h3>{v.title}</h3>{v.paragraphs.map(p=><p key={p} className={styles.prose}>{displayCopy(p)}</p>)}</div></article>)}</section>
 </div>
}
