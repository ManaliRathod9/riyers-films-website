'use client';
import {useEffect,useRef,useState,type CSSProperties} from 'react';
import Link from 'next/link';
import {ChevronLeft,ChevronRight,Pause,Play,Search,Grid2X2,GalleryHorizontalEnd} from 'lucide-react';
import {motion,useReducedMotion} from 'motion/react';
import {films,moods,themes,type Film} from '@/data/content';
import {Art,Label} from './ui';
import {useInView,usePageVisible} from './motion-environment';
export function FilmCard({film,watch=false}:{film:Film;watch?:boolean}){return <article className="film-card"><Link href={`/films/${film.slug}`} className="poster-link"><Art src={watch&&film.slug==='diplopiia'?'/assets/diplopia_poster.webp':film.poster} alt={`${film.title} original artwork`} contain sizes="(max-width: 600px) 45vw, (max-width: 1000px) 30vw, 23vw"/><span className="poster-cta">Explore film</span></Link><Label>{film.metadata}</Label><h3><Link href={`/films/${film.slug}`}>{film.title}</Link></h3><p>{film.description}</p>{watch&&<div className="watch-actions">{film.videos.map(v=><a key={v.url} href={v.url} target="_blank" rel="noopener noreferrer"><Play size={14}/>{v.label}<span className="sr-only"> on YouTube (new tab)</span></a>)}</div>}</article>}
export function FilmGallery({items=films,autoPlay=false}:{items?:Film[];autoPlay?:boolean}){
 const autoplayDelay=800;
 const transitionDuration=.25;
 const [step,setStep]=useState(0);
 const [restart,setRestart]=useState(0);
 const [userPaused,setUserPaused]=useState(false);
 const [keyboardFocus,setKeyboardFocus]=useState(false);
 const [touching,setTouching]=useState(false);
 const stage=useRef<HTMLDivElement>(null);
 const touchStart=useRef({x:0,y:0});
 const suppressClick=useRef(false);
 const reduced=useReducedMotion();
 const pageVisible=usePageVisible();
 const inView=useInView(stage,{amount:.15,margin:'-95px 0px 0px 0px'});
 const count=items.length;
 const active=count?((step%count)+count)%count:0;
 const film=items[active];
 const running=autoPlay&&count>1&&inView&&pageVisible&&!reduced&&!userPaused&&!touching&&!keyboardFocus;
 // Exactly one timeout. Any interaction, slide change or visibility change
 // cancels it; resuming starts a fresh interval shared with the progress bar.
 useEffect(()=>{
  if(!running||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const timer=window.setTimeout(()=>setStep(s=>s+1),autoplayDelay);
  return()=>window.clearTimeout(timer);
 },[running,step,restart,count,autoplayDelay]);
 const move=(delta:number)=>{setStep(s=>s+delta);setRestart(r=>r+1)};
 const select=(index:number)=>{
  let delta=(index-active+count)%count;
  if(delta>count/2)delta-=count;
  move(delta);
 };
 if(!film)return <p className="empty">No films match your selection.</p>;
 // Stable virtual positions let the same poster cross the 8→1 boundary.
 // Only offstage, fully transparent slots are mounted/unmounted.
 const slots=Array.from({length:Math.min(count,7)},(_,i)=>i-Math.floor(Math.min(count,7)/2));
 return <div className="universe" data-active-index={active} data-autoplay={running?'running':'paused'} style={{'--film-color':themes[film.slug],'--carousel-delay':`${autoplayDelay}ms`,'--carousel-transition':`${transitionDuration}s`} as CSSProperties}
  onFocus={event=>{if(event.target.matches(':focus-visible'))setKeyboardFocus(true)}}
  onBlur={event=>{if(!event.currentTarget.contains(event.relatedTarget))setKeyboardFocus(false)}}
  onTouchStart={()=>setTouching(true)} onTouchEnd={()=>setTouching(false)} onTouchCancel={()=>setTouching(false)}>
  <div ref={stage} className="gallery-stage" role="region" aria-roledescription="carousel" aria-label="Film universe. Use left and right arrow keys to explore." tabIndex={0}
   onKeyDown={e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();move(e.key==='ArrowRight'?1:-1)}}}
   onTouchStart={e=>{touchStart.current={x:e.touches[0].clientX,y:e.touches[0].clientY};suppressClick.current=false}}
   onTouchEnd={e=>{
    const dx=e.changedTouches[0].clientX-touchStart.current.x;
    const dy=e.changedTouches[0].clientY-touchStart.current.y;
    if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy)){suppressClick.current=true;move(dx<0?1:-1)}
   }}>
   {slots.map(offset=>{
    const position=step+offset;
    const index=((position%count)+count)%count;
    const f=items[index];
    const visible=Math.abs(offset)<=2;
    const pose={x:`${offset*84}%`,scale:offset===0?1:.87-Math.abs(offset)*.04,rotateY:offset===0?0:offset>0?-18:18,opacity:visible?(offset===0?1:Math.abs(offset)===1?.86:.58):0};
    return <motion.button key={position} type="button" className={`gallery-poster ${offset===0?'selected':''}`} aria-label={`Select ${f.title}`} aria-pressed={offset===0} tabIndex={visible?0:-1} aria-hidden={!visible}
     onPointerDown={e=>{if(e.pointerType==='mouse')e.preventDefault()}}
     onClick={e=>{if(suppressClick.current){suppressClick.current=false;return}if(e.detail>0)e.currentTarget.blur();select(index)}}
     initial={pose} animate={pose} transition={{duration:reduced?0:transitionDuration,ease:[.22,1,.36,1]}}
     style={{zIndex:10-Math.abs(offset),pointerEvents:visible?'auto':'none',willChange:reduced?'auto':'transform, opacity'}}>
     <Art src={f.poster} alt={`${f.title} original poster`} contain sizes="(max-width: 600px) 55vw, 280px"/>
    </motion.button>
   })}
  </div>
  <div className="gallery-controls">
   <button className="icon-button" aria-label="Previous film" onPointerDown={e=>{if(e.pointerType==='mouse')e.preventDefault()}} onClick={e=>{if(e.detail>0)e.currentTarget.blur();move(-1)}}><ChevronLeft/></button>
   <div className="gallery-dots">{items.map((f,i)=><button key={f.slug} aria-label={`Show ${f.title}`} aria-pressed={i===active} onPointerDown={e=>{if(e.pointerType==='mouse')e.preventDefault()}} onClick={e=>{if(e.detail>0)e.currentTarget.blur();select(i)}}><span>{i===active&&<i key={`${step}-${restart}-${running}`} className={running?'slide-progress progressing':'slide-progress'} aria-hidden="true"/>}</span></button>)}</div>
   <span className="position" aria-label={`Film ${active+1} of ${count}`}>{String(active+1).padStart(2,'0')} / {String(count).padStart(2,'0')}</span>
   <button className="icon-button" aria-label="Next film" onPointerDown={e=>{if(e.pointerType==='mouse')e.preventDefault()}} onClick={e=>{if(e.detail>0)e.currentTarget.blur();move(1)}}><ChevronRight/></button>
   {autoPlay&&!reduced&&<button type="button" className="icon-button rotation-toggle" aria-label={userPaused?'Resume automatic slides':'Pause automatic slides'} onClick={()=>{setUserPaused(p=>!p);setRestart(r=>r+1)}}>{userPaused?<Play size={14}/>:<Pause size={14}/>}</button>}
  </div>
  <motion.div key={film.slug} className="gallery-copy" aria-live={running?'off':'polite'} aria-atomic="true" initial={reduced?false:{opacity:.55,x:10}} animate={{opacity:1,x:0}} transition={{duration:reduced?0:.2,ease:[.22,1,.36,1]}}><Label>{film.metadata}</Label><h3>{film.title}</h3><p>{film.description}</p><div className="actions"><Link className="button" href={`/films/${film.slug}`}>Explore film</Link><a className="text-link" href={film.videos[1].url} target="_blank" rel="noopener noreferrer"><Play size={14}/>Watch trailer<span className="sr-only"> on YouTube (new tab)</span></a></div></motion.div>
 </div>
}
export function FilmLibrary({emotionOnly=false}:{emotionOnly?:boolean}){
 const [query,setQuery]=useState('');const [format,setFormat]=useState('all');const [mood,setMood]=useState('All stories');const [genre,setGenre]=useState('all');const [view,setView]=useState('grid');
 const matches=films.filter(f=>f.title.toLowerCase().includes(query.toLowerCase().trim())&&(format==='all'||f.category===format)&&(mood==='All stories'||moods[mood].includes(f.slug))&&(genre==='all'||f.slug==='diplopiia'));
 return <div className="library">{!emotionOnly&&<div className="archive-tools"><label className="search"><Search size={18}/><input type="search" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Find your next story" aria-label="Search films by title"/></label><label className="select-label">Format<select value={format} onChange={e=>setFormat(e.target.value)}><option value="all">All productions</option><option value="film">Films</option><option value="series">Relatable Conversations</option></select></label><label className="select-label">Genre<select value={genre} onChange={e=>setGenre(e.target.value)}><option value="all">All genres</option><option value="horror">Psychological horror</option></select></label><div className="view-toggle"><button className="icon-button" aria-label="Grid view" aria-pressed={view==='grid'} onClick={()=>setView('grid')}><Grid2X2 size={19}/></button><button className="icon-button" aria-label="Immersive gallery view" aria-pressed={view==='gallery'} onClick={()=>setView('gallery')}><GalleryHorizontalEnd size={19}/></button></div></div>}
 <div className="mood-tabs" aria-label="Discover by emotion">{['All stories',...Object.keys(moods)].map(m=><button key={m} aria-pressed={mood===m} onClick={()=>setMood(m)}>{m}</button>)}</div><div className="result-meta"><p aria-live="polite">{matches.length} {matches.length===1?'film':'films'}</p><p>Emotions are a way to explore, not official genres.</p></div>{view==='gallery'?<FilmGallery items={matches}/>:<div className="film-grid">{matches.map(f=><FilmCard key={f.slug} film={f}/>)}</div>}{!matches.length&&view==='grid'&&<div className="empty"><h3>No stories found.</h3><p>Try another title or reset your filters.</p><button className="button secondary" onClick={()=>{setQuery('');setFormat('all');setMood('All stories');setGenre('all')}}>Reset filters</button></div>}</div>
}
