import type { NextConfig } from 'next';
import { profiles } from './src/data/site';

const nextConfig: NextConfig = {
  compress: true,
  poweredByHeader: false,
  images: {
    loader: 'custom',
    loaderFile: './src/lib/unsplash-loader.ts',
    remotePatterns: [{ protocol: 'https', hostname: 'images.unsplash.com', pathname: '/**' }],
    formats: ['image/avif', 'image/webp'],
    minimumCacheTTL: 2592000,
  },
  async redirects() {
    return [
      { source: '/index.html', destination: '/', permanent: true },
      { source: '/about.html', destination: '/about', permanent: true },
      { source: '/profiles.html', destination: '/profiles', permanent: true },
      { source: '/gallery', destination: '/profiles', permanent: true },
      { source: '/gallery.html', destination: '/profiles', permanent: true },
      { source: '/locations.html', destination: '/locations', permanent: true },
      { source: '/pricing.html', destination: '/pricing', permanent: true },
      { source: '/contact.html', destination: '/contact', permanent: true },
      { source: '/terms-and-conditions.html', destination: '/legal/terms', permanent: true },
      { source: '/privacy-policy.html', destination: '/legal/privacy', permanent: true },
      { source: '/disclaimer.html', destination: '/legal/disclaimer', permanent: true },
      ...['banjara-hills','jubilee-hills','hitech-city','gachibowli','madhapur','kondapur','begumpet','somajiguda','secunderabad','kukatpally','manikonda','uppal'].map((slug) => ({ source: `/${slug}-escorts.html`, destination: `/locations/${slug}`, permanent: true })),
      { source: '/terms', destination: '/legal/terms', permanent: true },
      { source: '/privacy', destination: '/legal/privacy', permanent: true },
      { source: '/disclaimer', destination: '/legal/disclaimer', permanent: true },
      ...profiles.map(({ slug }) => ({ source: `/${slug}.html`, destination: `/profiles/${slug}`, permanent: true })),
    ];
  },
};

export default nextConfig;
