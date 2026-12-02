import type { Metadata } from 'next';
import Image from 'next/image';
import { Breadcrumbs, SeoStructuredData } from '@/components/seo-structured-data';
import { ContactStrip } from '@/components/contact-strip';
import { SectionHeading } from '@/components/site-chrome';

const title='Hyderabad Profile Directory';
const description='Learn how Hyderabad Meet organizes escort and companion profile introductions, Hyderabad neighborhood guides, and direct enquiry information.';
const crumbs=[{name:'Home',href:'/'},{name:'About',href:'/about'}];
export const metadata:Metadata={title,description,alternates:{canonical:'/about'},openGraph:{title:`About Hyderabad Meet | Profile Directory`,description},twitter:{card:'summary_large_image',title:`About Hyderabad Meet | Profile Directory`,description}};

export default function About(){return <>
  <SeoStructuredData name={title} description={description} path="/about" crumbs={crumbs}/>
  <section className="page-hero"><span className="eyebrow">ABOUT HYDERABAD MEET</span><h1>Hyderabad Profile Directory by Hyderabad Meet</h1><p>Hyderabad Meet is an adults-only directory for escort and companion profile introductions, local neighborhood guides, and enquiry information.</p><Breadcrumbs items={crumbs}/></section>
  <section className="section-pad about-story"><div className="about-image"><Image src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1200&q=85" alt="Editorial portrait accompanying the Hyderabad Meet about page" fill sizes="(max-width: 640px) 100vw, 50vw" loading="lazy"/></div><div><span className="eyebrow">THE IDEA BEHIND THE DIRECTORY</span><h2>Clear profiles.<br/>Local context.<br/><em>Direct enquiries.</em></h2><p>Hyderabad Meet brings escort and companion profile introductions together with guides to twelve Hyderabad neighborhoods. Each profile page shows its published introduction and listed area.</p><p>Details and availability can change. Contact the team to confirm current information, timing, and arrangements before making plans. The directory does not claim independent verification for every profile.</p></div></section>
  <section className="section-pad approach"><SectionHeading eyebrow="OUR PRINCIPLES" title="The details matter."/><div className="approach-grid">{[['01','Clear communication','Useful information and direct ways to ask questions.'],['02','Privacy and respect','A considered approach to enquiries and personal information.'],['03','A local perspective','Guides to Hyderabad areas help visitors plan with context.'],['04','Profile-led browsing','Individual introductions with their own pages and enquiry links.']].map(([n,h,p])=><article key={n}><span>{n}</span><h3>{h}</h3><p>{p}</p></article>)}</div></section>
  <div className="section-pad contact-pad"><ContactStrip/></div>
</>;}
