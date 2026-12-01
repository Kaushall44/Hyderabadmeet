import type { Metadata } from 'next';
import { Breadcrumbs, SeoStructuredData } from '@/components/seo-structured-data';
import { ProfileCard } from '@/components/profile-card';
import { SectionHeading } from '@/components/site-chrome';
import { profiles } from '@/data/site';

const title = 'Hyderabad Escort Profiles';
const description = 'Browse Hyderabad escort profiles and independent companion introductions. Review each profile’s public details and enquiry options, then confirm availability directly.';
export const metadata: Metadata = { title, description, alternates: { canonical: '/profiles' }, openGraph: { title: `${title} | Hyderabad Meet`, description }, twitter: { card:'summary_large_image', title:`${title} | Hyderabad Meet`, description } };

export default function ProfilesPage() {
  const crumbs = [{name:'Home',href:'/'},{name:'Profiles',href:'/profiles'}];
  return <>
    <SeoStructuredData name={title} description={description} path="/profiles" crumbs={crumbs}/>
    <section className="page-hero"><span className="eyebrow">THE DIRECTORY / HYDERABAD</span><h1>Profiles, thoughtfully<br/><em>introduced.</em></h1><p>Explore independent companion profiles, note their listed areas, and check the details provided before reaching out. The directory helps people looking for Hyderabad escort profiles browse by name or neighborhood.</p><Breadcrumbs items={crumbs}/></section>
    <section className="section-pad listing-section"><SectionHeading eyebrow={`${profiles.length} PROFILE INTRODUCTIONS`} title="Meet the directory" copy="Each profile has an individual page with its public introduction, Hyderabad areas, and a direct enquiry option."/><div className="profile-grid">{profiles.map((profile,index)=><ProfileCard key={profile.slug} profile={profile} index={index}/>)}</div></section>
  </>;
}
