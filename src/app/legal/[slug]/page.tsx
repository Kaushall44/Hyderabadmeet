import type {Metadata} from 'next';
import {notFound} from 'next/navigation';
import {Breadcrumbs,SeoStructuredData} from '@/components/seo-structured-data';

const labels:Record<string,string>={terms:'Terms & Conditions',privacy:'Privacy Policy',disclaimer:'Disclaimer'};
type Props={params:Promise<{slug:string}>};
export function generateStaticParams(){return Object.keys(labels).map(slug=>({slug}));}
export async function generateMetadata({params}:Props):Promise<Metadata>{const {slug}=await params;const title=labels[slug];return title?{title,description:`${title} for the Hyderabad Meet website.`,alternates:{canonical:`/legal/${slug}`},robots:{index:false,follow:true}}:{title:'Page not found',robots:{index:false,follow:false}};}

export default async function Legal({params}:Props){
  const {slug}=await params;
  const title=labels[slug];
  if(!title)notFound();
  const description=`${title} for the Hyderabad Meet website and directory.`;
  const crumbs=[{name:'Home',href:'/'},{name:title,href:`/legal/${slug}`}];
  return <>
    <SeoStructuredData name={title} description={description} path={`/legal/${slug}`} crumbs={crumbs}/>
    <section className="page-hero legal-page"><span className="eyebrow">HYDERABAD MEET / INFORMATION</span><h1>{title}</h1><p>This page explains information relating to the Hyderabad Meet website and its directory.</p><Breadcrumbs items={crumbs}/><div className="legal-copy"><h2>Using this website</h2><p>The website provides profile introductions and local information for adults. Information may change over time. Contact the team to confirm current details before making plans.</p><h2>Enquiries and personal information</h2><p>When contacting the team, share only information needed to respond to your enquiry. When a Google Analytics measurement ID is configured, basic site visits may be measured to understand website use.</p><h2>Respectful use</h2><p>By using this website, you agree to use it lawfully and respectfully. The website is intended for adults aged 18 and over.</p></div></section>
  </>;
}
