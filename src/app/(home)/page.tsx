import { ServerCodeBlock } from 'fumadocs-ui/components/codeblock.rsc';
import Link from 'next/link';

import { Facts } from '@/components/facts';
import { Hero } from '@/components/hero';
import { Preview } from '@/components/preview';
import { docsRoute, tagline } from '@/lib/site';

const INSTALL = 'cargo add ruxtui';

export default function HomePage() {
  return (
    <div className="mx-auto flex w-full max-w-5xl flex-1 flex-col px-4 pt-12 pb-24">
      <div className="mx-auto flex w-full max-w-3xl flex-col items-center gap-6 text-center">
        <Hero />
        <h1 className="mt-6 text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
          {tagline}
        </h1>
        <div className="w-full max-w-xl text-left">
          <ServerCodeBlock lang="bash" code={INSTALL} codeblock={{ className: 'my-0' }} />
        </div>
        <div className="flex flex-wrap justify-center gap-2">
          <Link
            href={`${docsRoute}/installation`}
            className="flex h-9 items-center rounded-lg bg-fd-primary px-3 text-sm font-medium text-fd-primary-foreground transition-colors hover:bg-fd-primary/80"
          >
            Get started
          </Link>
          <Link
            href={`${docsRoute}/components/button`}
            className="flex h-9 items-center rounded-lg border px-3 text-sm font-medium transition-colors hover:bg-fd-muted"
          >
            View components
          </Link>
        </div>
        <Facts />
      </div>
      <section aria-labelledby="wall" className="mt-20">
        <h2 id="wall" className="mb-6 text-center text-sm text-fd-muted-foreground">
          Real components, compiled to WebAssembly. Try them.
        </h2>
        <Preview example="overview" title="RuxtUI components" className="h-[72rem] md:h-[40rem]" />
      </section>
    </div>
  );
}
