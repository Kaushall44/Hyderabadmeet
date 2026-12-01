import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Breadcrumbs, SeoStructuredData } from '@/components/seo-structured-data';
import { ContactStrip } from '@/components/contact-strip';
import { ProfileCard } from '@/components/profile-card';
import { locations, profiles } from '@/data/site';

type Props = { params: Promise<{slug:string}> };
export function generateStaticParams() { return locations.map(location=>({slug:location.slug})); }
export async function generateMetadata({params}:Props):Promise<Metadata> {
  const {slug}=await params;
  const location=locations.find(item=>item.slug===slug);
  return location ? { title:`${location.name} Escort Profiles & Area Guide`,description:location.description,alternates:{canonical:`/locations/${slug}`},openGraph:{title:`${location.name} Profiles | Hyderabad Meet`,description:location.description},twitter:{card:'summary_large_image',title:`${location.name} Profiles | Hyderabad Meet`,description:location.description} } : { title:'Location not found',robots:{index:false,follow:false} };
}

export default async function LocationDetail({params}:Props) {
  const {slug}=await params;
  const location=locations.find(item=>item.slug===slug);
  if(!location) notFound();
  const relatedLocations=location.related.flatMap(relatedSlug=>{const item=locations.find(candidate=>candidate.slug===relatedSlug);return item?[item]:[];});
  const relatedNames=new Set([location.name,...relatedLocations.map(item=>item.name)]);
  const localProfiles=profiles.filter(profile=>relatedNames.has(profile.areas[0])).slice(0,3);
  const crumbs=[{name:'Home',href:'/'},{name:'Locations',href:'/locations'},{name:location.name,href:`/locations/${location.slug}`}];
  const title=`${location.name} Escort Profiles & Area Guide`;
  return <>
    <SeoStructuredData name={title} description={location.description} path={`/locations/${location.slug}`} crumbs={crumbs}/>
    <section className="page-hero"><span className="eyebrow">HYDERABAD / NEIGHBORHOOD GUIDE</span><h1>{location.name}<br/><em>profile guide.</em></h1><p>{location.description}</p><Breadcrumbs items={crumbs}/></section>
    <section className="section-pad"><div className="location-story"><div><span className="eyebrow">A LOCAL PERSPECTIVE</span><h2>{location.descriptor}<br/><em>and a little more.</em></h2></div><div><p>{location.overview}</p><p>Profile pages list the areas shared by each person. Availability and arrangements can change, so contact the team to confirm current information before making plans.</p><Link className="text-link" href="/locations">Explore all Hyderabad neighborhood guides <span>↗</span></Link></div></div></section>
    <section className="section-pad related-section"><div className="section-row"><div><span className="eyebrow">PROFILES NEAR {location.name.toUpperCase()}</span><h2>Browse nearby profiles</h2></div><Link className="text-link" href="/profiles">Full profile directory <span>↗</span></Link></div>{localProfiles.length>0?<div className="profile-grid">{localProfiles.map((profile,index)=><ProfileCard key={profile.slug} profile={profile} index={index}/>)}</div>:<p className="location-empty">There are no profiles currently listed for this area. Browse all profiles or check back for updates.</p>}</section>
    <section className="section-pad nearby-section"><span className="eyebrow">AROUND {location.name.toUpperCase()}</span><h2>Nearby Hyderabad guides</h2><div className="nearby-links">{relatedLocations.map(nearby=><Link key={nearby.slug} href={`/locations/${nearby.slug}`}><span>{nearby.descriptor}</span><b>{nearby.name} ↗</b></Link>)}</div></section>
    <div className="section-pad contact-pad"><ContactStrip/></div>
  </>;
}
