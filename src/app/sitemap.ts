import type { MetadataRoute } from 'next';

import { pageDate } from '@/lib/dates';
import { absoluteUrl, createRoute, examplesRoute } from '@/lib/site';
import { source } from '@/lib/source';

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = source
    .getPages()
    .map((page) => ({ url: absoluteUrl(page.url), lastModified: pageDate(page) }));
  const apart = ['/', examplesRoute, createRoute].map((route) => ({ url: absoluteUrl(route) }));
  return [...apart, ...pages];
}
