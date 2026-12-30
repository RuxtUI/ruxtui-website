import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';

import {
  appName,
  componentsRoute,
  coreUrl,
  createRoute,
  docsRoute,
  examplesRoute,
  faqRoute,
  mainLinks,
} from './site';
import { Logo } from '@/components/logo';
import { SiteLinks } from '@/components/site-links';
import { ThemeSwitch } from '@/components/theme-switch';

export const baseOptions = {
  githubUrl: coreUrl,
  slots: { themeSwitch: ThemeSwitch },
  nav: {
    title: (
      <>
        <Logo />
        <span className="text-lg font-semibold">{appName}</span>
      </>
    ),
    children: <SiteLinks />,
  },
} satisfies BaseLayoutProps;

/** The header shows the links itself, so these are only for the menu of small screens. */
export const menuLinks: BaseLayoutProps['links'] = mainLinks.map((link) => ({
  ...link,
  on: 'menu',
}));

/** Shown in the search dialog before the first letter. */
export const searchLinks: [string, string][] = [
  ['Install RuxtUI', `${docsRoute}/installation`],
  ['Browse the components', componentsRoute],
  ['See complete screens', examplesRoute],
  ['Create a theme', createRoute],
  ['Questions and answers', faqRoute],
];
