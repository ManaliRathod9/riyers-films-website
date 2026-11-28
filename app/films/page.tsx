import type {Metadata} from 'next';
import {FilmLibrary} from '@/components/gallery';
import {FilmsHero} from '@/components/films-hero';
export const metadata:Metadata={title:'Our films',description:'We create films that question norms, provoke introspection, and bring meaningful conversations to the screen.',alternates:{canonical:'/films'}};
export default function Films(){return <><FilmsHero/><section className="section archive-section"><FilmLibrary/></section></>}
