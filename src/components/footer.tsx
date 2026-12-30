import { ArrowUpRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

import { Logo } from './logo';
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
  developerLinks,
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

const LINK =
  'rounded-sm transition-colors hover:text-fd-foreground focus-visible:ring-2 focus-visible:ring-fd-ring focus-visible:outline-none motion-reduce:transition-none';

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
                      className={`inline-flex items-center gap-1 py-1 text-fd-muted-foreground ${LINK}`}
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
      <div className="border-t">
        <div className="page-width flex w-full flex-wrap items-center justify-between gap-x-8 gap-y-6 py-7 text-sm text-fd-muted-foreground">
          <div>
            <div
              role="img"
              aria-label={`Signature of ${developer}`}
              className="aspect-[788/198] w-50 bg-fd-foreground mask-[url(/images/signature.svg)] mask-contain mask-no-repeat forced-colors:bg-[CanvasText]"
            />
            <p className="mt-3">
              © 2026 {developer}. {licenseName}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-x-7 gap-y-4">
            <nav aria-label={developer} className="flex flex-wrap gap-x-5 gap-y-1">
              {developerLinks.map(({ text, url }) => (
                <a key={url} href={url} className={`py-1.5 ${LINK}`}>
                  {text}
                </a>
              ))}
            </nav>
            <p className="inline-flex items-center gap-[0.45rem] rounded-full border px-4 py-2 font-medium text-fd-foreground">
              Made in Brazil
              <Image src="/images/flag-of-brazil.png" alt="" width={20} height={15} />
              for Rust
              <Image src="/images/ferris.png" alt="" width={26} height={17} />
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
