import type { MetadataRoute } from 'next';
import { tests } from '@/lib/tests';
export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://example.com';
  return [
    { url: base, lastModified: new Date() },
    { url: `${base}/about`, lastModified: new Date() },
    { url: `${base}/privacy`, lastModified: new Date() },
    ...tests.map((test) => ({ url: `${base}/quiz/${test.slug}`, lastModified: new Date() }))
  ];
}
