import { createGetUrl } from 'fumadocs-core/source';

export const appName = 'RuxtUI';
export const tagline = 'Native interface components for GPUI, in the style of shadcn/ui.';
export const docsRoute = '/docs';
export const coreUrl = 'https://github.com/RuxtUI/ruxtui-core';

/** Vercel gives the production domain of the project without the protocol. */
export function resolveSiteUrl(env: Record<string, string | undefined>): string {
  if (env.NEXT_PUBLIC_SITE_URL) return env.NEXT_PUBLIC_SITE_URL;
  const domain = env.VERCEL_PROJECT_PRODUCTION_URL;
  return domain ? `https://${domain}` : 'http://localhost:3000';
}

export const siteUrl = resolveSiteUrl(process.env);

const getImageUrl = createGetUrl('/og/docs');

export function getPageImageUrl(page: { slugs: string[] }) {
  const segments = [...page.slugs, 'image.png'];
  return { segments, url: getImageUrl(segments) };
}
