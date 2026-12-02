import type {Metadata} from 'next';
import Link from 'next/link';
import {Breadcrumbs,SeoStructuredData} from '@/components/seo-structured-data';
import {ContactStrip} from '@/components/contact-strip';
import {SectionHeading} from '@/components/site-chrome';

const title='Hyderabad Escort Profile Pricing';
const description='Review indicative Hyderabad escort profile enquiry prices and contact Hyderabad Meet to confirm current options, availability, timing, and terms.';
const crumbs=[{name:'Home',href:'/'},{name:'Pricing',href:'/pricing'}];
export const metadata:Metadata={title,description,alternates:{canonical:'/pricing'},openGraph:{title:`${title} | Hyderabad Meet`,description},twitter:{card:'summary_large_image',title,description}};
const tiers=[['01','Standard','Short visit','₹10,000'],['02','Premium','Extended visit','₹20,000'],['03','Private edition','Bespoke enquiry','₹30,000']];

export default function Pricing(){return <>
  <SeoStructuredData name={title} description={description} path="/pricing" crumbs={crumbs}/>
  <section className="page-hero"><span className="eyebrow">INDICATIVE PROFILE ENQUIRY PRICING</span><h1>Hyderabad Escort Profile Pricing</h1><p>See indicative pricing for Hyderabad profile enquiries. The listed tiers are references; contact Hyderabad Meet to confirm current options, availability, timing, and applicable terms.</p><Breadcrumbs items={crumbs}/></section>
  <section className="section-pad pricing-section"><SectionHeading eyebrow="INDICATIVE ENQUIRY TIERS" title="An easy place to start" copy="The listed amounts are references from the directory. Confirm current pricing and terms directly before making plans."/><div className="pricing-grid">{tiers.map(([number,name,subtitle,price])=><article key={name}><span className="eyebrow">{number} / {subtitle}</span><h3>{name}</h3><div className="price">{price}<small> onwards</small></div><p>Discuss the profile, timing, and arrangements directly before confirming.</p><a className="text-link" href={`https://wa.me/916969696969?text=${encodeURIComponent(`Hello, I would like to ask about the ${name} enquiry option on Hyderabad Meet.`)}`} target="_blank" rel="noopener noreferrer">Ask about this option <span>↗</span></a></article>)}</div><div className="pricing-note"><span>BEFORE YOU ENQUIRE</span><p>Check profile details · Ask about current availability · Clarify timing and terms · Review our <Link href="/services">service information</Link></p></div></section>
  <div className="section-pad contact-pad"><ContactStrip/></div>
</>;}
