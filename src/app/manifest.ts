import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Hyderabad Meet',
    short_name: 'Hyderabad Meet',
    description: 'Hyderabad profiles and neighborhood guides.',
    start_url: '/',
    display: 'standalone',
    background_color: '#211519',
    theme_color: '#3a131e',
    icons: [{ src: '/icon.svg', sizes: 'any', type: 'image/svg+xml', purpose: 'any' }],
  };
}
