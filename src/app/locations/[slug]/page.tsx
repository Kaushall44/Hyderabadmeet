import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Breadcrumbs, SeoStructuredData } from '@/components/seo-structured-data';
import { ContactStrip } from '@/components/contact-strip';
import { ProfileCard } from '@/components/profile-card';
import { locations, locationEditorial, profiles } from '@/data/site';

type Props = { params: Promise<{slug:string}> };
export function generateStaticParams() { return locations.map(location=>({slug:location.slug})); }
export async function generateMetadata({params}:Props):Promise<Metadata> {
  const {slug}=await params;
  const location=locations.find(item=>item.slug===slug);
  const title=`Escorts in ${location?.name ?? 'Hyderabad'}`;
  const description=location ? `Hyderabad escort profile information and local guidance for ${location.name}. Check listed profile areas and contact Hyderabad Meet to confirm current details.` : 'Hyderabad neighborhood profile guide.';
  return location ? { title,description,alternates:{canonical:`/locations/${slug}`},openGraph:{title:`${title} | Hyderabad Meet`,description},twitter:{card:'summary_large_image',title:`${title} | Hyderabad Meet`,description} } : { title:'Location not found',robots:{index:false,follow:false} };
}

export default async function LocationDetail({params}:Props) {
  const {slug}=await params;
  const location=locations.find(item=>item.slug===slug);
  if(!location) notFound();
  const relatedLocations=location.related.flatMap(relatedSlug=>{const item=locations.find(candidate=>candidate.slug===relatedSlug);return item?[item]:[];});
  const relatedNames=new Set([location.name,...relatedLocations.map(item=>item.name)]);
  const localProfiles=profiles.filter(profile=>relatedNames.has(profile.areas[0])).slice(0,3);
  const displayedProfiles=localProfiles.length?localProfiles:profiles.slice(0,3);
  const editorial=locationEditorial[location.slug];
  const crumbs=[{name:'Home',href:'/'},{name:'Locations',href:'/locations'},{name:location.name,href:`/locations/${location.slug}`}];
  const title=`Hyderabad Escort Profiles in ${location.name}`;
  return <>
    <SeoStructuredData name={title} description={location.description} path={`/locations/${location.slug}`} crumbs={crumbs}/>
    <section className="page-hero"><span className="eyebrow">HYDERABAD AREA GUIDE / {location.name.toUpperCase()}</span><h1>Hyderabad Escort Profiles in {location.name}</h1><p>{location.description} Check the area listed on each profile and confirm current details directly.</p><Breadcrumbs items={crumbs}/></section>
    <section className="section-pad"><div className="location-story"><div><span className="eyebrow">A LOCAL PERSPECTIVE</span><h2>{location.descriptor}<br/><em>and a little more.</em></h2></div><div><p>{location.overview}</p><p>{editorial[0]}</p><p>{editorial[1]}</p><p>Profile pages list the areas shared by each person. Availability and arrangements can change, so contact the team to confirm current information before making plans.</p><Link className="text-link" href="/locations">Explore all Hyderabad neighborhood guides <span>↗</span></Link></div></div></section>
    <section className="section-pad related-section"><div className="section-row"><div><span className="eyebrow">{localProfiles.length?`PROFILES NEAR ${location.name.toUpperCase()}`:'MORE HYDERABAD PROFILES'}</span><h2>{localProfiles.length?'Browse nearby profiles':'Browse profiles across Hyderabad'}</h2></div><Link className="text-link" href="/profiles">Full profile directory <span>↗</span></Link></div><div className="profile-grid">{displayedProfiles.map((profile,index)=><ProfileCard key={profile.slug} profile={profile} index={index}/>)}</div></section>
    <section className="section-pad nearby-section"><span className="eyebrow">AROUND {location.name.toUpperCase()}</span><h2>Nearby Hyderabad guides</h2><div className="nearby-links">{relatedLocations.map(nearby=><Link key={nearby.slug} href={`/locations/${nearby.slug}`}><span>{nearby.descriptor}</span><b>{nearby.name} ↗</b></Link>)}</div></section>
    <div className="section-pad contact-pad"><ContactStrip/></div>
  </>;
}
