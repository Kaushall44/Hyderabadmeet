import type {MetadataRoute} from 'next';
import {locations,profiles,siteUrl} from '@/data/site';

export default function sitemap():MetadataRoute.Sitemap {
  const pages=['about','profiles','locations','services','pricing','contact'];
  return [
    {url:siteUrl,priority:1},
    ...pages.map(route=>({url:`${siteUrl}/${route}`,priority:.8})),
    ...profiles.map(profile=>({url:`${siteUrl}/profiles/${profile.slug}`,priority:.7})),
    ...locations.map(location=>({url:`${siteUrl}/locations/${location.slug}`,priority:.6})),
  ];
}
