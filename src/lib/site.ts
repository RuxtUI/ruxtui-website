import { createGetUrl } from 'fumadocs-core/source';

import { release } from './release';

export const appName = 'RuxtUI';
export const tagline = 'Native interface components for GPUI, in light and dark themes.';
export const summary =
  'RuxtUI is an open source UI component library for GPUI, the Rust framework from the Zed editor. Build native desktop apps with light and dark themes and keyboard navigation.';
export const docsRoute = '/docs';
export const componentsRoute = `${docsRoute}/components`;
export const faqRoute = `${docsRoute}/faq`;
export const changelogRoute = `${docsRoute}/changelog`;
export const examplesRoute = '/examples';
export const customizeRoute = '/customize';
export const mcpRoute = '/mcp';
export const feedRoute = '/changelog.xml';
export const installCommand = 'cargo add ruxtui';
export const dependencyCommand = `${installCommand} gpui@${release.gpui} gpui_platform@${release.gpui}`;

export const organizationUrl = 'https://github.com/RuxtUI';
export const coreUrl = `${organizationUrl}/ruxtui-core`;
export const websiteUrl = `${organizationUrl}/ruxtui-website`;
export const crateUrl = 'https://crates.io/crates/ruxtui';
export const apiUrl = 'https://docs.rs/ruxtui';
export const changelogUrl = `${coreUrl}/blob/develop/CHANGELOG.md`;
export const developer = 'Nathan Nogueira';
export const developerLinks = [
  { text: 'GitHub', url: 'https://github.com/nathannogueira' },
  { text: 'LinkedIn', url: 'https://www.linkedin.com/in/nathannogueirar/' },
];
export const licenseName = 'Apache License 2.0';
export const licenseUrl = `${coreUrl}/blob/main/LICENSE`;

export const mainLinks = [
  { text: 'Docs', url: docsRoute },
  { text: 'Components', url: componentsRoute },
  { text: 'Examples', url: examplesRoute },
  { text: 'Customize', url: customizeRoute },
  { text: 'FAQ', url: faqRoute },
];

/** Vercel gives the production domain of the project without the protocol. */
export function resolveSiteUrl(env: Record<string, string | undefined>): string {
  if (env.NEXT_PUBLIC_SITE_URL) return env.NEXT_PUBLIC_SITE_URL;
  const domain = env.VERCEL_PROJECT_PRODUCTION_URL;
  return domain ? `https://${domain}` : 'http://localhost:3000';
}

export const siteUrl = resolveSiteUrl(process.env);

export function absoluteUrl(path: string): string {
  return new URL(path, siteUrl).href;
}

export const mcpUrl = absoluteUrl(mcpRoute);

const getImageUrl = createGetUrl('/og/docs');

export function getPageImageUrl(page: { slugs: string[] }) {
  const segments = [...page.slugs, 'image.png'];
  return { segments, url: getImageUrl(segments) };
}
