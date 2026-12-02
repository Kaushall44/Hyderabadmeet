import type {MetadataRoute} from 'next';
import {locations,profiles,siteUrl} from '@/data/site';

export default function sitemap():MetadataRoute.Sitemap {
  const pages=['about','profiles','locations','services','pricing','contact'];
  const contentChangedAt=new Date('2026-12-03');
  return [
    {url:siteUrl,lastModified:contentChangedAt},
    ...pages.map(route=>({url:`${siteUrl}/${route}`,lastModified:contentChangedAt})),
    ...profiles.map(profile=>({url:`${siteUrl}/profiles/${profile.slug}`,lastModified:contentChangedAt})),
    ...locations.map(location=>({url:`${siteUrl}/locations/${location.slug}`,lastModified:contentChangedAt})),
  ];
}
