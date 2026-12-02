import type {Metadata} from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {notFound} from 'next/navigation';
import {Breadcrumbs,SeoStructuredData} from '@/components/seo-structured-data';
import {ContactStrip} from '@/components/contact-strip';
import {ProfileCard} from '@/components/profile-card';
import {locations,profiles,siteUrl} from '@/data/site';

type Props={params:Promise<{slug:string}>};
export function generateStaticParams(){return profiles.map(profile=>({slug:profile.slug}));}
export async function generateMetadata({params}:Props):Promise<Metadata>{
  const {slug}=await params;
  const profile=profiles.find(item=>item.slug===slug);
  if(!profile)return {title:'Profile not found',robots:{index:false,follow:false}};
  const title=`${profile.name} Escort Profile in Hyderabad`;
  const description=profile.metaDescription;
  return {title,description,alternates:{canonical:`/profiles/${profile.slug}`},openGraph:{title:`${title} | Hyderabad Meet`,description},twitter:{card:'summary_large_image',title:`${title} | Hyderabad Meet`,description}};
}

export default async function ProfilePage({params}:Props){
  const {slug}=await params;
  const profile=profiles.find(item=>item.slug===slug);
  if(!profile)notFound();
  const relatedProfiles=profiles.filter(item=>item.slug!==slug).slice(0,3);
  const areaSlug=profile.areas[0].toLowerCase().replaceAll(' ','-');
  const area=locations.find(item=>item.slug===areaSlug);
  const crumbs=[{name:'Home',href:'/'},{name:'Profiles',href:'/profiles'},{name:profile.name,href:`/profiles/${profile.slug}`}];
  const pageTitle=`${profile.name} Escort Profile in Hyderabad`;
  const description=profile.metaDescription;
  const profileUrl=`${siteUrl}/profiles/${profile.slug}`;
  const profileSchema={'@context':'https://schema.org','@graph':[
    {'@type':'ProfilePage','@id':`${profileUrl}#profilepage`,'url':profileUrl,'name':`${profile.name} profile`,'mainEntity':{'@id':`${profileUrl}#person`}},
    {'@type':'Person','@id':`${profileUrl}#person`,'name':profile.name,'url':profileUrl,'homeLocation':{'@type':'Place','name':profile.areas[0]}},
  ]};
  return <>
    <SeoStructuredData name={pageTitle} description={description} path={`/profiles/${profile.slug}`} crumbs={crumbs}/>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(profileSchema).replace(/</g,'\\u003c')}}/>
    <section className="detail-hero">
      <div className="detail-portrait"><Image src={profile.image} alt={`${profile.name}, independent companion in ${profile.areas[0]}, Hyderabad`} fill sizes="(max-width: 640px) 100vw, 45vw" preload/></div>
      <div className="detail-copy"><Breadcrumbs items={crumbs}/><span className="eyebrow">{profile.label.toUpperCase()} / {profile.areas[0].toUpperCase()}, HYDERABAD</span><h1>{profile.name} <em>Escort Profile in Hyderabad</em></h1><p>{profile.description} This profile lists {profile.areas[0]}, Hyderabad. Contact the team to confirm current details and availability.</p>
        <div className="detail-tags"><span>{profile.age} years</span><span>{profile.areas[0]}</span><span>Hyderabad</span><span>Adults 18+</span></div>
        <a className="button button-gold" href="https://wa.me/916969696969?text=Hello%2C%20I%27d%20like%20to%20enquire%20about%20a%20profile%20on%20Hyderabad%20Meet." target="_blank" rel="noopener noreferrer">Enquire about this profile <span>&#8599;</span></a>
        <small>Confirm availability and arrangements directly before making plans.</small>
      </div>
    </section>
    <section className="section-pad detail-notes"><span className="eyebrow">A CLOSER LOOK</span><h2>A profile to explore<br/><em>at your own pace.</em></h2><p>{profile.editorial[0]}</p><p>{profile.editorial[1]}</p><p>This page reflects the profile information currently published in the directory. Ask the team to clarify any point that matters and confirm arrangements before deciding how to proceed.</p>{area&&<Link className="text-link" href={`/locations/${area.slug}`}>Explore {profile.areas[0]} <span>&#8599;</span></Link>}</section>
    <section className="section-pad related-section"><div className="section-row"><div><span className="eyebrow">KEEP EXPLORING</span><h2>More profiles</h2></div><Link className="text-link" href="/profiles">Full profile directory <span>&#8599;</span></Link></div><div className="profile-grid">{relatedProfiles.map((item,index)=><ProfileCard key={item.slug} profile={item} index={index}/>)}</div></section>
    <div className="section-pad contact-pad"><ContactStrip/></div>
  </>;
}
