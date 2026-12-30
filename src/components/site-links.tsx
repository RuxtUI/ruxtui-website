'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { mainLinks } from '@/lib/site';

/** The most specific link that contains the page, so that Docs does not light up everywhere. */
export function activeLink(pathname: string): string | undefined {
  return mainLinks
    .map(({ url }) => url)
    .filter((url) => pathname === url || pathname.startsWith(`${url}/`))
    .sort((first, second) => second.length - first.length)[0];
}

/** Main links of the header. Small screens have them in the menu. */
export function SiteLinks() {
  const active = activeLink(usePathname());
  return (
    <nav aria-label="Main" className="ms-5 max-lg:hidden">
      <ul className="flex items-center">
        {mainLinks.map(({ text, url }) => (
          <li key={url}>
            <Link
              href={url}
              aria-current={active === url ? 'true' : undefined}
              className="rounded-lg px-2.5 py-1.5 text-sm font-medium text-fd-muted-foreground transition-colors hover:text-fd-foreground focus-visible:ring-2 focus-visible:ring-fd-ring focus-visible:outline-none aria-[current]:text-fd-foreground"
            >
              {text}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
