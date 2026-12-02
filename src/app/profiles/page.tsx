import type { Metadata } from 'next';
import { Breadcrumbs, SeoStructuredData } from '@/components/seo-structured-data';
import { ProfileCard } from '@/components/profile-card';
import { SectionHeading } from '@/components/site-chrome';
import { profiles } from '@/data/site';

const title = 'Hyderabad Escort Profiles';
const description = 'Browse escort profiles in Hyderabad, read each companion introduction and listed area, then contact Hyderabad Meet to confirm current details and availability.';
export const metadata: Metadata = { title, description, alternates: { canonical: '/profiles' }, openGraph: { title: `${title} | Hyderabad Meet`, description }, twitter: { card:'summary_large_image', title:`${title} | Hyderabad Meet`, description } };

export default function ProfilesPage() {
  const crumbs = [{name:'Home',href:'/'},{name:'Profiles',href:'/profiles'}];
  return <>
    <SeoStructuredData name={title} description={description} path="/profiles" crumbs={crumbs}/>
    <section className="page-hero"><span className="eyebrow">HYDERABAD MEET / PROFILE DIRECTORY</span><h1>Hyderabad Escort Profiles</h1><p>Browse escort and companion profiles in Hyderabad. Each profile has an introduction, a listed area, and an enquiry path; contact Hyderabad Meet to confirm current details and availability.</p><Breadcrumbs items={crumbs}/></section>
    <section className="section-pad listing-section"><SectionHeading eyebrow={`${profiles.length} PROFILE INTRODUCTIONS`} title="Meet the directory" copy="Each profile has an individual page with its public introduction, Hyderabad areas, and a direct enquiry option."/><div className="profile-grid">{profiles.map((profile,index)=><ProfileCard key={profile.slug} profile={profile} index={index}/>)}</div></section>
  </>;
}
