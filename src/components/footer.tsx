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
      { text: 'Components', url: componentsRoute },
      { text: 'Theming', url: `${docsRoute}/theming` },
      { text: 'Accessibility', url: `${docsRoute}/accessibility` },
      { text: 'Questions and answers', url: faqRoute },
    ],
  },
  {
    title: 'Project',
    links: [
      { text: 'Source code', url: coreUrl },
      { text: 'crates.io', url: crateUrl },
      { text: 'API reference', url: apiUrl },
      { text: 'Changelog', url: changelogRoute },
      { text: 'Contribute', url: `${coreUrl}/blob/main/CONTRIBUTING.md` },
      { text: 'Website source', url: websiteUrl },
      { text: 'llms.txt', url: '/llms.txt' },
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
    <footer className="border-t">
      <div className="page-width grid w-full grid-cols-2 gap-x-8 gap-y-10 pt-14 pb-12 text-sm/5.5 text-fd-muted-foreground min-[56.25rem]:grid-cols-[2fr_1fr_1fr_1fr] min-[56.25rem]:pb-19">
        <div className="col-span-full flex flex-col gap-3 min-[56.25rem]:col-span-1">
          <p className="flex items-center gap-2.5 text-fd-foreground">
            <Brand />
          </p>
          <p>
            Native interface components for GPUI, open source.
            <br />
            <Link href={licenseUrl} className={`underline underline-offset-4 ${LINK}`}>
              {licenseName}
            </Link>
          </p>
          <p className="mt-auto pt-6">
            <span className="inline-flex items-center gap-[0.45rem] rounded-full border px-4 py-2 font-medium text-fd-foreground">
              Made in
              <FlagOfBrazil />
              for
              <Drawing name="rust" label="Rust" className="size-5" />
            </span>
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
                    className={`inline-flex items-center gap-1 py-1 pointer-coarse:min-h-11 ${LINK}`}
                  >
                    {text}
                    {url.startsWith('http') && (
                      <ArrowUpRight aria-hidden className="size-3 opacity-70" />
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
        {/* The icons go below the last line of links, so the signature lines up with the badge. */}
        <div className="col-span-full flex flex-col gap-2 min-[56.25rem]:col-span-1 min-[56.25rem]:-mb-10 min-[56.25rem]:items-end min-[56.25rem]:justify-end">
          <Drawing
            name="signature"
            label={`Signature of ${developer}`}
            className="-mx-1 aspect-[788/198] w-42 text-fd-foreground"
          />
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
    </footer>
  );
}
