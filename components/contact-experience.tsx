'use client';

import Image from 'next/image';
import {useInView} from 'motion/react';
import {useEffect,useRef,useState,type PointerEvent} from 'react';
import {ArrowUpRight,Mail,MapPin,Phone} from 'lucide-react';
import {SocialIcon} from './footer';
import {useHeroMotionDisabled,usePageVisible} from './motion-environment';
import {site} from '@/data/content';
import styles from './contact-experience.module.css';

function WhatsAppIcon(){return <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.52 3.48A11.9 11.9 0 0 0 12.05 0C5.47 0 .11 5.35.1 11.94c0 2.1.55 4.16 1.6 5.98L0 24l6.24-1.64a11.95 11.95 0 0 0 5.8 1.48h.01C18.63 23.84 24 18.49 24 11.9c0-3.18-1.24-6.17-3.48-8.42ZM12.05 21.82a9.9 9.9 0 0 1-5.04-1.38l-.36-.21-3.7.97.99-3.6-.24-.37a9.86 9.86 0 0 1-1.52-5.29c0-5.48 4.46-9.94 9.94-9.94a9.9 9.9 0 0 1 7.03 2.92 9.87 9.87 0 0 1 2.91 7.02c0 5.48-4.47 9.88-10.01 9.88Zm5.45-7.4c-.3-.15-1.77-.87-2.04-.97-.28-.1-.48-.15-.68.15-.2.3-.77.97-.94 1.17-.17.2-.35.23-.65.08-.3-.15-1.26-.47-2.4-1.48-.89-.79-1.49-1.77-1.67-2.07-.17-.3-.02-.46.13-.61.14-.13.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.38-.03-.53-.07-.15-.67-1.62-.92-2.22-.24-.58-.48-.5-.67-.51h-.58c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.49 0 1.47 1.07 2.89 1.22 3.09.15.2 2.1 3.2 5.1 4.49.71.3 1.27.48 1.7.62.72.23 1.37.2 1.89.12.58-.09 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.13-.27-.2-.57-.35Z"/></svg>}
const topics=['Film collaboration','Production partnership','Distribution inquiry','Creative discussion','General inquiry'];
export function ContactExperience(){
 const root=useRef<HTMLDivElement>(null),art=useRef<HTMLDivElement>(null),hero=useRef<HTMLElement>(null);
 const [reduced,setReduced]=useState(false),[topic,setTopic]=useState(topics[0]);
 const motionDisabled=useHeroMotionDisabled(),pageVisible=usePageVisible();
 const heroVisible=useInView(hero,{amount:.05});
 const motionPaused=reduced||motionDisabled||!pageVisible||!heroVisible;
 useEffect(()=>{const m=matchMedia('(prefers-reduced-motion: reduce)');const sync=()=>setReduced(m.matches);sync();m.addEventListener('change',sync);return()=>m.removeEventListener('change',sync)},[]);
 useEffect(()=>{if(!('IntersectionObserver' in window))return;const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.setAttribute('data-visible','true');observer.unobserve(e.target)}}),{threshold:.1});root.current?.querySelectorAll('[data-contact-reveal]').forEach(e=>{e.setAttribute('data-ready','true');observer.observe(e)});return()=>observer.disconnect()},[]);
 function reset(){art.current?.style.setProperty('--x','0px');art.current?.style.setProperty('--y','0px')}
 function move(e:PointerEvent<HTMLElement>){if(motionPaused||e.pointerType!=='mouse')return;const r=e.currentTarget.getBoundingClientRect();art.current?.style.setProperty('--x',`${((e.clientX-r.left)/r.width-.5)*12}px`);art.current?.style.setProperty('--y',`${((e.clientY-r.top)/r.height-.5)*8}px`)}
 const inquiry=`mailto:satish@riyersfilms.com?subject=${encodeURIComponent(topic+'  -  Riyers Films')}&body=${encodeURIComponent('Hello Riyers Films,\n\nI would like to discuss '+topic.toLowerCase()+'.\n\nProject / idea:\n\nTimeline:\n\nName:\nContact details:\n')}`;
 return <div className={styles.desk} ref={root} data-contact-paused={motionPaused}>
 <section ref={hero} className={styles.hero} aria-labelledby="contact-title" onPointerMove={move} onPointerLeave={reset}>
  <div ref={art} className={styles.art} data-contact-parallax><div className={styles.zoom} data-contact-zoom><Image src="/assets/team-about2.webp" alt="An original Riyers Films discussion with script pages in hand" fill priority sizes="(max-width: 700px) 100vw, 62vw"/></div></div>
  <div className={styles.ambient} aria-hidden="true"/><div className={styles.shade} aria-hidden="true"/><div className={styles.grain} aria-hidden="true"/>
  <div className={styles.copy}><p className="eyebrow">A conversation is where it begins</p><h1 id="contact-title"><span>Let’s create</span><span>something</span><em>meaningful.</em></h1><p className={styles.intro}>For collaborations, film projects, partnerships, or creative discussions.</p><div className={styles.actions}><a href="mailto:satish@riyersfilms.com"><Mail size={19} aria-hidden="true"/>Email us<ArrowUpRight className={styles.arrow} size={17} aria-hidden="true"/></a><a href="https://wa.me/917208102083"><WhatsAppIcon/>WhatsApp<ArrowUpRight className={styles.arrow} size={17} aria-hidden="true"/></a></div></div>
  <div className={styles.heroBottom}><span>The Director’s Desk</span></div>
 </section>
 <section className={styles.contact} aria-label="Connect with Riyers Films" data-contact-reveal>
  <div className={styles.details}><p className="eyebrow">Get in touch</p><h2>A shared vision.<br/><em>A new beginning.</em></h2><address><a className={styles.email} href="mailto:satish@riyersfilms.com">satish@riyersfilms.com</a><a href="tel:+917208102083"><Phone size={16} aria-hidden="true"/>+91 72081 02083</a><p><MapPin size={16} aria-hidden="true"/>Mumbai, India</p></address><p className={styles.established}>Independent film &amp; storytelling studio · Established 2014</p><div className={styles.socials} aria-label="Official social media">{site.socials.map(s=><a href={s.url} key={s.url} target="_blank" rel="noopener noreferrer"><SocialIcon name={s.label.replace(' profile','')}/><span>{s.label.replace(' profile','')}</span><span className="sr-only">(opens in a new tab)</span><ArrowUpRight size={12} aria-hidden="true"/></a>)}</div></div>
  <div className={styles.inquiry}><p className="eyebrow">Start a conversation</p><h2>Tell us what<br/><em>you’re imagining.</em></h2><p>A story taking shape, a production in motion, or an idea waiting to be explored.</p><label htmlFor="inquiry-type">What would you like to discuss?</label><select id="inquiry-type" value={topic} onChange={e=>setTopic(e.target.value)}>{topics.map(t=><option key={t}>{t}</option>)}</select><a className={styles.emailAction} href={inquiry}><Mail size={18} aria-hidden="true"/>Start an email inquiry<ArrowUpRight size={18} className={styles.arrow} aria-hidden="true"/></a><p className={styles.note}>Opens your email app with a starting outline. Add your details and send it when you’re ready.</p></div>
 </section>
 </div>
}
