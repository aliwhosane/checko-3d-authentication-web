import type { MetadataRoute } from 'next';
import { site } from './content';

/** sitemap.xml: currently the home page only. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: site.url, changeFrequency: 'monthly', priority: 1 }];
}
