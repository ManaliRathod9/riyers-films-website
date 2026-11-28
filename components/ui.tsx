import Image from 'next/image';
import Link from 'next/link';
import { type ReactNode } from 'react';
export function Art({src,alt,className='',priority=false,contain=false,sizes='(max-width: 700px) 100vw, 50vw'}:{src:string;alt:string;className?:string;priority?:boolean;contain?:boolean;sizes?:string}) {
 return <div className={`art ${contain?'contain':''} ${className}`}><Image src={src} alt={alt} fill sizes={sizes} priority={priority} fetchPriority={priority?'high':undefined}/></div>;
}
export function Button({href,children,secondary=false}:{href:string;children:ReactNode;secondary?:boolean}){return <Link className={`button ${secondary?'secondary':''}`} href={href}>{children}</Link>}
export function Label({children}:{children:ReactNode}) {return <p className="eyebrow">{children}</p>}
export function Heading({label,title,children}:{label:string;title:string;children?:ReactNode}){return <div className="section-heading"><div><Label>{label}</Label><h2>{title}</h2></div>{children}</div>}
