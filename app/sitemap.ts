import type { MetadataRoute } from 'next';

const base = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://ravagef.vercel.app';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${base}/en`, lastModified: new Date(), changeFrequency: 'monthly', priority: 1 },
    { url: `${base}/es`, lastModified: new Date(), changeFrequency: 'monthly', priority: 1 },
  ];
}
