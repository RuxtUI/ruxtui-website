import type { MetadataRoute } from 'next';

import { pageDate } from '@/lib/dates';
import { absoluteUrl } from '@/lib/site';
import { source } from '@/lib/source';

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = source
    .getPages()
    .map((page) => ({ url: absoluteUrl(page.url), lastModified: pageDate(page) }));
  return [{ url: absoluteUrl('/') }, ...pages];
}
