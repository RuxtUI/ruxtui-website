import { ArrowUpRight } from 'lucide-react';
import Link from 'next/link';

import { Logo } from './logo';
import { release } from '@/lib/release';
import {
  apiUrl,
  appName,
  changelogRoute,
  componentsRoute,
  coreUrl,
  crateUrl,
  docsRoute,
  faqRoute,
  developer,
  licenseName,
  licenseUrl,
  websiteUrl,
} from '@/lib/site';

const GROUPS = [
  {
    title: 'Learn',
    links: [
      { text: 'Introduction', url: docsRoute },
      { text: 'Installation', url: `${docsRoute}/installation` },
      { text: 'Components', url: componentsRoute },
      { text: 'Theming', url: `${docsRoute}/theming` },
      { text: 'Accessibility', url: `${docsRoute}/accessibility` },
    ],
  },
  {
    title: 'Project',
    links: [
      { text: 'Questions and answers', url: faqRoute },
      { text: 'Changelog', url: changelogRoute },
      { text: 'Contribute', url: `${coreUrl}/blob/main/CONTRIBUTING.md` },
      { text: licenseName, url: licenseUrl },
    ],
  },
  {
    title: 'Elsewhere',
    links: [
      { text: 'GitHub', url: coreUrl },
      { text: 'crates.io', url: crateUrl },
      { text: 'API reference', url: apiUrl },
      { text: 'Website source', url: websiteUrl },
      { text: 'llms.txt', url: '/llms.txt' },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t">
      <div className="page-width grid w-full gap-10 py-14 text-sm sm:grid-cols-3 lg:grid-cols-[2fr_1fr_1fr_1fr]">
        <div className="flex max-w-72 flex-col gap-3 sm:col-span-3 lg:col-span-1">
          <p className="flex items-center gap-2.5 text-lg font-semibold">
            <Logo />
            {appName}
          </p>
          <p className="leading-6 text-fd-muted-foreground">
            Native interface components for GPUI, open source under the {licenseName}.
          </p>
          <p className="leading-6 text-fd-muted-foreground">
            Developed by {developer}. Latest version: {release.version}.
          </p>
        </div>
        {GROUPS.map(({ title, links }) => (
          <nav key={title} aria-label={title}>
            <h2 className="mb-3 font-medium">{title}</h2>
            <ul className="flex flex-col gap-1">
              {links.map(({ text, url }) => {
                const external = url.startsWith('http');
                return (
                  <li key={url}>
                    <Link
                      href={url}
                      className="inline-flex items-center gap-1 rounded-sm py-1 text-fd-muted-foreground transition-colors hover:text-fd-foreground focus-visible:ring-2 focus-visible:ring-fd-ring focus-visible:outline-none motion-reduce:transition-none"
                    >
                      {text}
                      {external && <ArrowUpRight aria-hidden className="size-3 opacity-70" />}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        ))}
      </div>
    </footer>
  );
}
