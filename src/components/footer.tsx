import Link from 'next/link';

import { appName, coreUrl, docsRoute } from '@/lib/site';

const LINKS = [
  { text: 'Docs', url: docsRoute },
  { text: 'GitHub', url: coreUrl },
  { text: 'crates.io', url: 'https://crates.io/crates/ruxtui' },
  { text: 'API reference', url: 'https://docs.rs/ruxtui' },
  { text: 'Contribute', url: `${coreUrl}/blob/main/CONTRIBUTING.md` },
  { text: 'License', url: `${coreUrl}/blob/main/LICENSE` },
];

export function Footer() {
  return (
    <footer className="border-t">
      <div className="mx-auto flex w-full max-w-5xl flex-col items-center justify-between gap-4 px-4 py-8 text-sm text-fd-muted-foreground md:flex-row">
        <p>{appName} is open source, under the MIT license.</p>
        <nav aria-label="Project">
          <ul className="flex flex-wrap justify-center gap-x-5 gap-y-2">
            {LINKS.map(({ text, url }) => (
              <li key={text}>
                <Link href={url} className="transition-colors hover:text-fd-foreground">
                  {text}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}
