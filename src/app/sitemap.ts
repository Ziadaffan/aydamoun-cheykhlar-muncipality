import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/seo';

// Public pages, all server-rendered with their content. /news is left out: that page is `noindex`.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL, changeFrequency: 'weekly', priority: 1 },
    { url: `${SITE_URL}/about-us`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${SITE_URL}/history`, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${SITE_URL}/services`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${SITE_URL}/announcements`, changeFrequency: 'daily', priority: 0.7 },
    { url: `${SITE_URL}/jobs`, changeFrequency: 'weekly', priority: 0.6 },
    { url: `${SITE_URL}/documents`, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${SITE_URL}/associations`, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${SITE_URL}/taxi-stops`, changeFrequency: 'monthly', priority: 0.5 },
  ];
}
