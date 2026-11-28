import type {Metadata} from 'next';
import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import '@fontsource/cormorant-garamond/400.css';
import '@fontsource/cormorant-garamond/400-italic.css';
import './globals.css';
import {BackButton} from '@/components/back-button';
import {Navigation} from '@/components/navigation';
import {Footer} from '@/components/footer';
import {origin,site} from '@/data/content';
export const metadata: Metadata={metadataBase:new URL(origin),title:{default:'Cinema beyond the obvious | Riyers Films',template:'%s | Riyers Films'},description:'Riyers Films  -  independent films, psychological dramas and emotionally rooted stories.',openGraph:{type:'website',siteName:'Riyers Films',images:[{url:'/assets/social-preview.jpg',width:1200,height:630,alt:'Riyers Films  -  Stories That Stay'}]},twitter:{card:'summary_large_image'},icons:{icon:'/assets/official-logo.png'}};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body id="top"><a className="skip-link" href="#main">Skip to content</a><Navigation/><BackButton/><main id="main">{children}</main><Footer/><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({'@context':'https://schema.org','@type':'Organization',name:'Riyers Films',url:origin,logo:origin+'/assets/official-logo.png',foundingDate:'2014',email:'satish@riyersfilms.com',telephone:'+917208102083',sameAs:site.socials.map(s=>s.url)}).replace(/</g,'\\u003c')}}/></body></html>}
