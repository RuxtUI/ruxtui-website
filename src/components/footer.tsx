import { ArrowUpRight } from 'lucide-react';
import Link from 'fumadocs-core/link';

import { Brand } from './logo';
import {
  apiUrl,
  changelogRoute,
  componentsRoute,
  coreUrl,
  crateUrl,
  developer,
  developerLinks,
  docsRoute,
  faqRoute,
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
      { text: 'Theming', url: `${docsRoute}/theming` },
      { text: 'Accessibility', url: `${docsRoute}/accessibility` },
    ],
  },
  {
    title: 'Resources',
    links: [
      { text: 'Components', url: componentsRoute },
      { text: 'API reference', url: apiUrl },
      { text: 'Changelog', url: changelogRoute },
      { text: 'FAQ', url: faqRoute },
      { text: 'llms.txt', url: '/llms.txt' },
    ],
  },
  {
    title: 'Project',
    links: [
      { text: 'Source code', url: coreUrl },
      { text: 'crates.io', url: crateUrl },
      { text: 'Contribute', url: `${coreUrl}/blob/main/CONTRIBUTING.md` },
      { text: 'Website source', url: websiteUrl },
    ],
  },
];

const LINK =
  'rounded-sm transition-colors hover:text-fd-foreground focus-visible:ring-2 focus-visible:ring-fd-ring focus-visible:outline-none motion-reduce:transition-none';

/** A drawing of one color, which follows the text around it. */
function Drawing({ name, label, className }: { name: string; label?: string; className: string }) {
  return (
    <span
      role={label && 'img'}
      aria-label={label}
      aria-hidden={!label}
      style={{ maskImage: `url(/images/${name}.svg)` }}
      className={`block bg-current mask-contain mask-no-repeat forced-colors:bg-[CanvasText] ${className}`}
    />
  );
}

function FlagOfBrazil() {
  return (
    <svg viewBox="0 0 200 140" role="img" aria-label="Brazil" className="w-5.5 rounded-xs">
      <path fill="#009739" d="M0 0H200V140H0Z" />
      <path fill="#fedd00" d="M100 17L183 70L100 123L17 70Z" />
      <circle cx="100" cy="70" r="35" fill="#012169" />
      <path d="M66 63Q104 58 133 82" fill="none" stroke="#fff" strokeWidth="7" />
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="border-t text-sm/5.5 text-fd-muted-foreground">
      <div className="page-width grid w-full grid-cols-[repeat(3,minmax(0,max-content))] justify-center gap-x-[clamp(1rem,22vw_-_3.9rem,5rem)] gap-y-9 pt-14 pb-12 max-[24.3125rem]:gap-x-5 max-[21.5rem]:grid-cols-[repeat(2,minmax(0,max-content))] max-[21.5rem]:gap-x-14 min-[56.3125rem]:grid-cols-[minmax(0,1fr)_repeat(3,max-content)] min-[56.3125rem]:justify-normal min-[56.3125rem]:gap-x-[clamp(3rem,6.5vw,6rem)] min-[56.3125rem]:gap-y-10">
        <div className="col-span-full flex flex-col items-center gap-3 text-center min-[56.3125rem]:col-span-1 min-[56.3125rem]:items-start min-[56.3125rem]:text-left">
          <p className="flex items-center gap-2.5 text-fd-foreground">
            <Brand />
          </p>
          <p className="max-w-88">
            Native interface components for GPUI, open source.
            <br />
            <Link href={licenseUrl} className={`underline underline-offset-4 ${LINK}`}>
              {licenseName}
            </Link>
          </p>
        </div>
        {GROUPS.map(({ title, links }) => (
          <nav key={title} aria-label={title}>
            <h2 className="mb-2.5 font-medium text-fd-foreground">{title}</h2>
            <ul className="flex flex-col gap-0.5">
              {links.map(({ text, url }) => (
                <li key={url}>
                  <Link
                    href={url}
                    className={`inline-flex items-center gap-1 py-1 whitespace-nowrap pointer-coarse:min-h-11 ${LINK}`}
                  >
                    {text}
                    {url.startsWith('http') && (
                      <ArrowUpRight
                        aria-hidden
                        className="size-3 opacity-70 max-[24.3125rem]:hidden"
                      />
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div>
        <div className="page-width flex w-full flex-col items-center gap-5 pb-12 min-[56.3125rem]:flex-row min-[56.3125rem]:justify-between">
          <p className="inline-flex items-center gap-[0.45rem] rounded-full border px-4 py-2 font-medium text-fd-foreground">
            Made in
            <FlagOfBrazil />
            for
            <Drawing name="rust" label="Rust" className="size-5" />
          </p>
          <div className="flex items-center gap-5">
            <Drawing
              name="signature"
              label={`Signature of ${developer}`}
              className="aspect-[788/198] w-35 text-fd-foreground"
            />
            <span aria-hidden className="h-5 w-px bg-fd-border" />
            <nav
              aria-label={developer}
              className="-mx-[7px] flex gap-1 pointer-coarse:-mx-[13px] pointer-coarse:gap-0"
            >
              {developerLinks.map(({ text, url }) => (
                <Link
                  key={url}
                  href={url}
                  title={text}
                  aria-label={`${developer} on ${text}`}
                  className={`grid size-8 place-items-center pointer-coarse:size-11 ${LINK}`}
                >
                  <Drawing name={text.toLowerCase()} className="size-4.5" />
                </Link>
              ))}
            </nav>
          </div>
        </div>
      </div>
    </footer>
  );
}
