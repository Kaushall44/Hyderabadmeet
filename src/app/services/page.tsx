import type {Metadata} from 'next';
import Link from 'next/link';
import {Breadcrumbs,SeoStructuredData} from '@/components/seo-structured-data';
import {ContactStrip} from '@/components/contact-strip';
import {siteUrl} from '@/data/site';

const title='Hyderabad Escort & Companion Services';
const description='Explore Hyderabad escort and companion profile information for dining, social outings, city visits, parties, and formal events. Confirm options and availability directly.';
const crumbs=[{name:'Home',href:'/'},{name:'Services',href:'/services'}];
export const metadata:Metadata={title,description,alternates:{canonical:'/services'},openGraph:{title:`${title} | Hyderabad Meet`,description},twitter:{card:'summary_large_image',title,description}};
const options=[
  ['01','Personal companionship','Review profile introductions and ask the team about current options and arrangements.'],
  ['02','Dining and social outings','Explore information for dining, cinema, and relaxed social plans in Hyderabad.'],
  ['03','City visits and sightseeing','Ask about possible outings around Hyderabad and confirm locations and timing in advance.'],
  ['04','Parties and social events','Review companionship information for celebrations and selected social occasions.'],
  ['05','Formal events and dinners','Discuss the event, expectations, schedule, and profile details before making plans.'],
  ['06','Individual preferences','Contact the team with questions about your plans, listed profile areas, and current availability.'],
];

export default function Services(){
  const serviceSchema={'@context':'https://schema.org','@type':'Service','name':'Hyderabad Meet profile and companionship information','serviceType':'Profile directory and enquiry information','description':description,'url':`${siteUrl}/services`,'provider':{'@id':`${siteUrl}/#organization`},'areaServed':{'@type':'City','name':'Hyderabad'}};
  return <>
    <SeoStructuredData name={title} description={description} path="/services" crumbs={crumbs}/>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(serviceSchema).replace(/</g,'\\u003c')}}/>
    <section className="page-hero"><span className="eyebrow">ESCORT & COMPANION INFORMATION / HYDERABAD</span><h1>Hyderabad Escort & Companion Services</h1><p>Explore Hyderabad escort and companion profile information for dining, social outings, city visits, and events. Options and availability depend on current arrangements, so confirm details directly.</p><Breadcrumbs items={crumbs}/></section>
    <section className="section-pad services-page"><span className="eyebrow">WAYS TO EXPLORE</span><h2>Social plans, with<br/><em>the details in view.</em></h2><div className="service-grid">{options.map(([number,name,copy])=><article key={number}><span>{number}</span><h3>{name}</h3><p>{copy}</p></article>)}</div></section>
    <section className="section-pad service-next"><div><span className="eyebrow">A CLEAR NEXT STEP</span><h2>Start with a profile.</h2><p>Browse the directory, check the profile areas, and ask about current availability before confirming an arrangement.</p></div><div className="service-next-actions"><Link className="button button-gold" href="/profiles">Explore profiles <span>↗</span></Link><Link className="text-link" href="/pricing">View indicative pricing <span>↗</span></Link><Link className="text-link" href="/locations">Browse Hyderabad areas <span>↗</span></Link></div></section>
    <div className="section-pad contact-pad"><ContactStrip/></div>
  </>;
}
