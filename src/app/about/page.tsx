import type { Metadata } from 'next';
import Image from 'next/image';
import { Breadcrumbs, SeoStructuredData } from '@/components/seo-structured-data';
import { ContactStrip } from '@/components/contact-strip';
import { SectionHeading } from '@/components/site-chrome';

const title='About Hyderabad Meet';
const description='Learn about Hyderabad Meet, a local profile directory and city guide built around clear information, local context, and thoughtful enquiries.';
const crumbs=[{name:'Home',href:'/'},{name:'About',href:'/about'}];
export const metadata:Metadata={title,description,alternates:{canonical:'/about'},openGraph:{title:`${title} | City Profile Directory`,description},twitter:{card:'summary_large_image',title:`${title} | Hyderabad Meet`,description}};

export default function About(){return <>
  <SeoStructuredData name={title} description={description} path="/about" crumbs={crumbs}/>
  <section className="page-hero"><span className="eyebrow">ABOUT HYDERABAD MEET</span><h1>A more thoughtful<br/><em>way to discover.</em></h1><p>Hyderabad Meet is a local profile directory and city guide. It brings profile introductions, neighborhood context, and clear enquiry paths together in one place.</p><Breadcrumbs items={crumbs}/></section>
  <section className="section-pad about-story"><div className="about-image"><Image src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1200&q=85" alt="Editorial portrait photograph" fill sizes="(max-width: 640px) 100vw, 50vw" loading="lazy"/></div><div><span className="eyebrow">THE IDEA BEHIND THE DIRECTORY</span><h2>Good information<br/>makes room for<br/><em>better decisions.</em></h2><p>Browse at your own pace. Each profile has a dedicated page with its introduction and listed areas, while the city guides help visitors compare parts of Hyderabad before making an enquiry.</p><p>Profile details and availability can change. We encourage visitors to ask questions directly, confirm current arrangements, and share only information needed to handle an enquiry.</p></div></section>
  <section className="section-pad approach"><SectionHeading eyebrow="OUR PRINCIPLES" title="The details matter."/><div className="approach-grid">{[['01','Clear communication','Useful information and direct ways to ask questions.'],['02','Privacy and respect','A considered approach to enquiries and personal information.'],['03','A local perspective','Guides to Hyderabad areas help visitors plan with context.'],['04','Profile-led browsing','Individual introductions with their own pages and enquiry links.']].map(([n,h,p])=><article key={n}><span>{n}</span><h3>{h}</h3><p>{p}</p></article>)}</div></section>
  <div className="section-pad contact-pad"><ContactStrip/></div>
</>;}
