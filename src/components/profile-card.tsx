import Image from 'next/image';
import Link from 'next/link';
import type {Profile} from '@/data/site';

export function ProfileCard({profile,index=0}:{profile:Profile;index?:number}){
  return <article className="profile-card">
    <Link className="profile-image" href={`/profiles/${profile.slug}`} aria-label={`View ${profile.name} profile`}>
      <Image src={profile.image} alt={`${profile.name}, independent companion in ${profile.areas[0]}, Hyderabad`} fill sizes="(max-width: 640px) 50vw, (max-width: 1000px) 33vw, 420px" loading="lazy"/>
      <span className="image-index">{String(index+1).padStart(2,'0')}</span>
      {profile.vip&&<span className="image-tag">PRIVATE EDITION</span>}
    </Link>
    <div className="profile-info"><div className="profile-meta"><span>{profile.label}</span><span>{profile.age} YEARS</span></div><h3><Link href={`/profiles/${profile.slug}`}>{profile.name}</Link></h3><p>{profile.areas[0]} / Hyderabad</p><Link className="text-link" href={`/profiles/${profile.slug}`}>View profile <span>&#8599;</span></Link></div>
  </article>;
}
