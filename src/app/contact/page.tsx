import type {Metadata} from 'next';
import {Breadcrumbs,SeoStructuredData} from '@/components/seo-structured-data';
import {ContactStrip} from '@/components/contact-strip';

const title='Hyderabad Profile Enquiries';
const description='Contact Hyderabad Meet by WhatsApp or phone about escort profiles, listed areas, indicative pricing, and current availability in Hyderabad.';
const crumbs=[{name:'Home',href:'/'},{name:'Contact',href:'/contact'}];
export const metadata:Metadata={title,description,alternates:{canonical:'/contact'},openGraph:{title:`Contact Hyderabad Meet | Profile Enquiries`,description},twitter:{card:'summary_large_image',title:`Contact Hyderabad Meet | Profile Enquiries`,description}};

export default function Contact(){return <>
  <SeoStructuredData name={title} description={description} path="/contact" crumbs={crumbs}/>
  <section className="page-hero"><span className="eyebrow">CONTACT HYDERABAD MEET</span><h1>Contact Hyderabad Meet for Profile Enquiries</h1><p>Ask about an escort or companion profile, a Hyderabad neighborhood, indicative pricing, or current availability. Use WhatsApp or call the team to confirm details.</p><Breadcrumbs items={crumbs}/></section>
  <section className="section-pad contact-detail"><div><span className="eyebrow">HERE WHEN YOU NEED US</span><h2>Reach the team.</h2><p>Choose the contact option that works for you. Include a profile or neighborhood in your message so the team can respond with relevant details.</p></div><div className="contact-options"><a href="https://wa.me/916969696969?text=Hello%2C%20I%27d%20like%20to%20enquire%20with%20Hyderabad%20Meet." target="_blank" rel="noopener noreferrer"><span>01 / MESSAGE</span><b>WhatsApp ↗</b></a><a href="tel:+916969696969"><span>02 / CALL</span><b>+91 69696 96969 ↗</b></a></div></section>
  <div className="section-pad contact-pad"><ContactStrip/></div>
</>;}
