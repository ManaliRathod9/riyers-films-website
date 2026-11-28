'use client';

import Image from 'next/image';
import Link from 'next/link';
import {useInView} from 'motion/react';
import {useEffect,useRef,useState,type CSSProperties,type PointerEvent} from 'react';
import {ArrowDown} from 'lucide-react';
import {useHeroMotionDisabled,usePageVisible} from './motion-environment';
import {displayCopy} from '@/data/display-copy';
import {site,awardArt} from '@/data/content';
import styles from './awards-experience.module.css';

const festival='8th Haryana International Film Festival (HIFF)';
const awards=[
 {title:'Best Short Film',recipient:'After the Sunset',credit:'Directed by Ms. Shreya Rastogi',image:'/assets/awards-shreya.webp',alt:'Portrait with the Best Short Film trophy for After the Sunset',caption:'Celebrating the Best Short Film award.'},
 {title:'Best Actor',recipient:'Mr. Avtar Gill',credit:'After the Sunset',image:'/assets/awards-avtar-shreya.webp',alt:'Two members of the After the Sunset team celebrating with the trophy',caption:'A moment of celebration for After the Sunset.'},
];
export function AwardsExperience(){
 const root=useRef<HTMLDivElement>(null),display=useRef<HTMLDivElement>(null),hero=useRef<HTMLElement>(null);
 const [reduced,setReduced]=useState(false);
 const motionDisabled=useHeroMotionDisabled(),pageVisible=usePageVisible();
 const heroVisible=useInView(hero,{amount:.05});
 const motionPaused=reduced||motionDisabled||!pageVisible||!heroVisible;
 useEffect(()=>{const media=matchMedia('(prefers-reduced-motion: reduce)');const sync=()=>setReduced(media.matches);sync();media.addEventListener('change',sync);return()=>media.removeEventListener('change',sync)},[]);
 useEffect(()=>{const elements=root.current?.querySelectorAll('[data-reveal]');if(!elements)return;if(!('IntersectionObserver' in window))return;const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.setAttribute('data-visible','true');observer.unobserve(e.target)}}),{threshold:.12});elements.forEach(e=>{e.setAttribute('data-reveal-ready','true');observer.observe(e)});return()=>observer.disconnect()},[]);
 function move(e:PointerEvent<HTMLElement>){if(motionPaused||e.pointerType!=='mouse')return;const r=e.currentTarget.getBoundingClientRect();display.current?.style.setProperty('--px',`${((e.clientX-r.left)/r.width-.5)*12}px`);display.current?.style.setProperty('--py',`${((e.clientY-r.top)/r.height-.5)*8}px`)}
 function reset(){display.current?.style.setProperty('--px','0px');display.current?.style.setProperty('--py','0px')}
 return <div ref={root} className={styles.experience} data-paused={motionPaused}>
  <section ref={hero} className={styles.hero} aria-labelledby="awards-title" onPointerMove={move} onPointerLeave={reset}>
   <div className={styles.spotlight} aria-hidden="true"/>
   <div className={styles.display} ref={display} data-award-parallax aria-hidden="true"><div className={styles.entrance}><div className={styles.zoom} data-award-zoom><Image src="/assets/images/awards-hero.webp" alt="" fill priority unoptimized sizes="(max-width: 700px) 100vw, 58vw"/></div></div><div className={styles.sweep} aria-hidden="true"/></div>
   <div className={styles.shade} aria-hidden="true"/><div className={styles.grain} aria-hidden="true"/>
   <div className={styles.particles} aria-hidden="true">{Array.from({length:16},(_,i)=><i key={i} style={{left:`${18+(i*17)%79}%`,top:`${12+(i*23)%77}%`,'--delay':`${-i*1.7}s`,'--duration':`${13+i%5*3}s`} as CSSProperties}/>)}</div>
   <div className={styles.copy}><p className="eyebrow">Independent cinema. Shared recognition.</p><h1 id="awards-title"><span>Stories worth</span><em>celebrating.</em></h1><p className={styles.subtitle}>Festival Recognition</p></div>
   <div className={styles.heroBottom}><a href="#golden-recognition" className={styles.scroll}><ArrowDown size={18}/><span>The Golden Spotlight</span></a></div>
  </section>
  <div className={styles.ribbon}><p>Independent stories. <em>Extraordinary moments.</em></p></div>
  <section id="golden-recognition" className={styles.recognition} aria-labelledby="recognition-title"><header className={styles.sectionHeading}><div><p className="eyebrow">The Golden Spotlight · 2026</p><h2 id="recognition-title">A story. Two honours.</h2></div><p>{festival}<br/>Kurukshetra University, Haryana, India</p></header>
   <div className={styles.gallery}>{awards.map((a,i)=><article key={a.title} className={styles.award} data-reveal style={{'--stagger':`${i*160}ms`} as CSSProperties}><figure><div className={styles.photo}><Image src={a.image} alt={a.alt} fill sizes="(max-width: 700px) 90vw, 42vw"/></div><figcaption>{a.caption}</figcaption></figure><div className={styles.awardInfo}><p className={styles.awardYear}>HIFF <span>2026</span></p><h3>{a.title}</h3><p className={styles.recipient}>{a.recipient}</p><p>{a.credit}</p><p className={styles.festival}>{festival}</p><Link href="/films/after-the-sunset" className={styles.filmLink}>Explore After the Sunset</Link></div></article>)}</div>
  </section>
  <section className={styles.feature} aria-labelledby="featured-film-title" data-reveal><div className={styles.poster}><Image src="/assets/film-after-sunset.webp" alt="After the Sunset original film artwork" fill sizes="(max-width: 700px) 90vw, 36vw"/></div><div className={styles.featureCopy}><p className="eyebrow">The film behind the honours</p><h2 id="featured-film-title">After the Sunset</h2><div className={styles.laurel}><Image src={awardArt} alt="Original Best Short Film artwork, Haryana International Film Festival 2026" width={180} height={130}/><p>Best Short Film<br/>Best Actor  -  Mr. Avtar Gill<span>{festival} · 2026</span></p></div>{site.awards.map(p=><p key={p}>{displayCopy(p)}</p>)}<Link className="button secondary" href="/films/after-the-sunset">Explore the film</Link></div></section>
 </div>
}
