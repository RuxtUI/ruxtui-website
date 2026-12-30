import { createGetUrl } from 'fumadocs-core/source';

export const appName = 'RuxtUI';
export const tagline = 'Native interface components for GPUI, in the style of shadcn/ui.';
export const docsRoute = '/docs';
export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';

const getImageUrl = createGetUrl('/og/docs');

export function getPageImageUrl(page: { slugs: string[] }) {
  const segments = [...page.slugs, 'image.png'];
  return { segments, url: getImageUrl(segments) };
}
