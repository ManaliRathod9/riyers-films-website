import type {Metadata} from 'next';
import Link from 'next/link';
import {Art,Button,Heading,Label} from '@/components/ui';
import {Hero} from '@/components/hero';
import {FilmGallery} from '@/components/gallery';
import {EpisodeSection,Spotlight,Story} from '@/components/sections';
import {awardArt} from '@/data/content';
export const metadata:Metadata={alternates:{canonical:'/'}};
export default function Home(){return <>
<Hero/>
<section id="universe" className="section universe-section"><Heading label="The Riyers cinematic universe" title="Every story, a world of its own."><Link className="text-link" href="/films">View all films</Link></Heading><FilmGallery autoPlay/></section>
<Spotlight/>

<EpisodeSection showcase/><Story/>
<section className="section recognition-strip"><Art src={awardArt} alt="Best Short Film  -  Haryana International Film Festival 2026 original artwork" contain/><div><Label>Awards &amp; recognition</Label><h2>Stories that<br/>find their people.</h2><p>Best Short Film &amp; Best Actor (Avtar Gill) · Haryana International Film Festival 2026</p><Button href="/awards" secondary>Festival recognition</Button></div></section></>}
