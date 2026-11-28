import type {MetadataRoute} from 'next';
import {films,origin} from '@/data/content';
export default function sitemap():MetadataRoute.Sitemap{return ['', '/films','/about','/awards','/watch','/contact','/archive',...films.map(f=>`/films/${f.slug}`)].map(p=>({url:origin+p}))}
