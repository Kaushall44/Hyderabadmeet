import type {Metadata} from 'next';
import {Breadcrumbs,SeoStructuredData} from '@/components/seo-structured-data';
import {ContactStrip} from '@/components/contact-strip';

const title='Contact Hyderabad Meet';
const description='Contact Hyderabad Meet by phone, WhatsApp, or email for profile and Hyderabad neighborhood enquiries.';
const crumbs=[{name:'Home',href:'/'},{name:'Contact',href:'/contact'}];
export const metadata:Metadata={title,description,alternates:{canonical:'/contact'},openGraph:{title:`${title} | Hyderabad`,description},twitter:{card:'summary_large_image',title,description}};

export default function Contact(){return <>
  <SeoStructuredData name={title} description={description} path="/contact" crumbs={crumbs}/>
  <section className="page-hero"><span className="eyebrow">CONTACT HYDERABAD MEET</span><h1>Start with a<br/><em>conversation.</em></h1><p>Ask about a profile, Hyderabad neighborhood, or current availability. The team can help clarify the information shared on this directory.</p><Breadcrumbs items={crumbs}/></section>
  <section className="section-pad contact-detail"><div><span className="eyebrow">HERE WHEN YOU NEED US</span><h2>Reach the team.</h2><p>Choose the contact option that works for you. Include a profile or neighborhood in your message so the team can respond with relevant details.</p></div><div className="contact-options"><a href="https://wa.me/918595767689?text=Hello%2C%20I%27d%20like%20to%20enquire%20with%20Hyderabad%20Meet." target="_blank" rel="noopener noreferrer"><span>01 / MESSAGE</span><b>WhatsApp ↗</b></a><a href="tel:+918595767689"><span>02 / CALL</span><b>+91 85957 67689 ↗</b></a><a href="mailto:info.aarohiverma@gmail.com"><span>03 / EMAIL</span><b>info.aarohiverma@gmail.com ↗</b></a></div></section>
  <div className="section-pad contact-pad"><ContactStrip/></div>
</>;}
