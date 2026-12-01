import type { Metadata } from 'next';
import Link from 'next/link';
import { Breadcrumbs, SeoStructuredData } from '@/components/seo-structured-data';
import { SectionHeading } from '@/components/site-chrome';
import { locations } from '@/data/site';

const title = 'Hyderabad Neighborhood Guides';
const description = 'Explore Hyderabad profile and neighborhood guides for Banjara Hills, Jubilee Hills, Hitech City, Gachibowli, Madhapur, Kondapur, and more.';
export const metadata: Metadata = { title, description, alternates: { canonical: '/locations' }, openGraph: { title: `${title} | Hyderabad Meet`, description }, twitter: { card:'summary_large_image', title:`${title} | Hyderabad Meet`, description } };

export default function LocationsPage() {
  const crumbs = [{name:'Home',href:'/'},{name:'Locations',href:'/locations'}];
  return <>
    <SeoStructuredData name={title} description={description} path="/locations" crumbs={crumbs}/>
    <section className="page-hero"><span className="eyebrow">A SENSE OF PLACE</span><h1>Hyderabad profiles<br/><em>by neighborhood.</em></h1><p>Explore profile and local guides for Banjara Hills, Jubilee Hills, Hitech City, Gachibowli, Madhapur, Kondapur, and six more areas across Hyderabad.</p><Breadcrumbs items={crumbs}/></section>
    <section className="section-pad"><SectionHeading eyebrow="12 NEIGHBORHOOD GUIDES" title="Hyderabad, mapped" copy="Choose an area for local context, nearby profiles, and the right enquiry links."/><div className="location-grid location-list">{locations.map((location,index)=><Link href={`/locations/${location.slug}`} key={location.slug}><span>{String(index+1).padStart(2,'0')} / HYDERABAD</span><h3>{location.name}</h3><p>{location.descriptor}</p><b aria-hidden="true">↗</b></Link>)}</div></section>
  </>;
}
