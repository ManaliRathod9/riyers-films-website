import type {Metadata} from 'next';
import {notFound} from 'next/navigation';
import Link from 'next/link';
import {films} from '@/data/content';
import legacy from '@/data/legacy.json';
import mediaIndex from '@/data/media-index.json';
import {Art,Heading,Label} from '@/components/ui';
import {ArrowUpRight} from 'lucide-react';
import {EpisodeSection} from '@/components/sections';
import {FilmCard} from '@/components/gallery';
import {WatchHero} from '@/components/watch-hero';
import {AwardsExperience} from '@/components/awards-experience';
import {ContactExperience} from '@/components/contact-experience';
import {AboutHero} from '@/components/about-hero';
import {AboutEditorial} from '@/components/about-editorial';
const titles:Record<string,string>={about:'Behind the stories',awards:'Festival recognition',watch:'Watch our films',contact:'Let’s create something meaningful',archive:'Studio archive'};
const descriptions:Record<string,string>={about:'The Riyers Films story, our filmmaking practice and the people behind the frame.',awards:'Festival recognition for After the Sunset at the 8th Haryana International Film Festival.',watch:'Discover Riyers Films productions, trailers and the Relatable Conversations series.',contact:'Contact Riyers Films in Mumbai for film collaborations, production partnerships and creative discussions.',archive:'Original artwork and words from the earlier Riyers Films website.'};
export function generateStaticParams(){return Object.keys(titles).map(section=>({section}))}
export async function generateMetadata({params}:{params:Promise<{section:string}>}):Promise<Metadata>{const {section}=await params;return {title:titles[section],description:descriptions[section],alternates:{canonical:`/${section}`},openGraph:{title:titles[section],description:descriptions[section],siteName:'Riyers Films',images:[{url:'/assets/social-preview.jpg',width:1200,height:630,alt:'Riyers Films - Stories That Stay'}]}}}
export default async function Page({params}:{params:Promise<{section:string}>}){const {section}=await params;if(!titles[section])notFound();
 if(section==='about')return <><AboutHero/><AboutEditorial/></>;
 if(section==='awards')return <AwardsExperience/>;
 if(section==='watch')return <><WatchHero/><section className="section"><Heading label="The screening room" title="Independent films"/><div className="film-grid">{films.filter(f=>f.category==='film').map(f=><FilmCard film={f} key={f.slug} watch/>)}</div></section><EpisodeSection/><section className="section watch-trailers"><Heading label="Relatable Conversations" title="Trailers"/><div className="trailer-list">{[...films].filter(f=>f.episode).sort((a,b)=>(a.episode??0)-(b.episode??0)).map(f=><a key={f.slug} href={f.videos[1].url} target="_blank" rel="noopener noreferrer">{f.title}<span>Watch trailer</span></a>)}</div><div className="watch-channel"><p>More from Riyers Films</p><a href="https://www.youtube.com/riyersfilms" target="_blank" rel="noopener noreferrer" aria-label="YouTube channel (opens in a new tab)"><svg className="watch-youtube-icon" width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path fill="#ff0033" d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8Z"/><path fill="#fff" d="m9.6 15.6 6.2-3.6-6.2-3.6z"/></svg><span>YouTube channel</span><ArrowUpRight size={17} aria-hidden="true"/></a></div></section></>;
 if(section==='contact')return <ContactExperience/>;
 return <><section className="page-heading"><Label>From the original website</Label><h1>The studio<br/><em>archive.</em></h1><p>Original artwork and words from the earlier Riyers Films homepage.</p></section><section className="section legacy-copy">{legacy.paragraphs.map((p,i)=><p key={i}>{p}</p>)}</section><section className="section"><Heading label="Original collection" title="From our worlds"/><div className="legacy-grid">{legacy.images.map(img=><a href={img.url} key={img.src}><Art src={img.src} alt={`Original Riyers Films archive artwork: ${img.name}`} contain/></a>)}</div><details className="legacy-links"><summary>Complete original media collection</summary><p>Every retrieved original media reference, including responsive variants, is preserved here.</p>{mediaIndex.map(m=><a href={m.src} key={m.url}>{m.name}</a>)}</details><details className="legacy-links"><summary>Original archive destinations</summary><p>These links preserve the older homepage destinations, including links that were already unavailable at the time of the audit.</p>{legacy.links.map((l,i)=><a key={i} href={l.url.startsWith('/')?'https://riyersfilms.com'+l.url:l.url}>{l.label}</a>)}</details><Link className="text-link" href="/films">Explore the film archive</Link></section></>
}
