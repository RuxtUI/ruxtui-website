import type { Metadata } from 'next';
import Link from 'next/link';

import { FullCode } from '@/components/full-code';
import { Preview } from '@/components/preview';
import { ScreenExample } from '@/components/screen-example';
import { listComponents } from '@/lib/components';
import { getExample } from '@/lib/core';
import { SCREENS } from '@/lib/screens';
import { examplesRoute } from '@/lib/site';

const title = 'Example applications for GPUI';
const description =
  'Six desktop apps in Rust, built only with RuxtUI: a server monitor, a Git client, an assistant, a mail client, preferences and a sign in. Run them and copy the code.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: examplesRoute },
  openGraph: { title, description, url: examplesRoute },
};

const FOCUS = 'focus-visible:ring-2 focus-visible:ring-fd-ring focus-visible:outline-none';

export default async function ExamplesPage() {
  const components = new Map(
    (await listComponents()).map((component) => [component.slug, component]),
  );
  return (
    <div className="flex flex-1 flex-col">
      <div className="page-width border-b pt-14 pb-12 sm:pt-18">
        <h1 className="text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.08] font-semibold tracking-[-0.035em] text-balance">
          Complete apps to start from
        </h1>
        <p className="mt-5 max-w-160 text-lg leading-7 text-pretty text-fd-muted-foreground">
          Six desktop apps, built only with RuxtUI. Use them here, then copy the one you need and
          put your own data in it.
        </p>
        <nav aria-label="Examples" className="mt-7 flex flex-wrap gap-2">
          {SCREENS.map(({ id, title: name }) => (
            <a
              key={id}
              href={`#${id}`}
              className={`flex h-9 items-center rounded-lg border px-3.5 text-sm font-medium transition-colors hover:bg-fd-muted motion-reduce:transition-none pointer-coarse:h-11 ${FOCUS}`}
            >
              {name}
            </a>
          ))}
        </nav>
      </div>
      <div className="page-width grid gap-x-6 gap-y-16 pt-14 pb-20 min-[67.5rem]:grid-cols-2">
        {SCREENS.map(({ id, title: name, description: text, example, uses, half }) => (
          <ScreenExample
            key={id}
            id={id}
            title={name}
            description={text}
            half={half}
            preview={
              <Preview
                example={example}
                title={`${name} preview`}
                start="desktop"
                className="min-h-0 flex-1"
              />
            }
            code={<FullCode code={getExample(example).source} />}
          >
            <p className="mt-3 flex flex-wrap gap-x-3.5 gap-y-1 text-sm leading-6 text-fd-muted-foreground">
              Built with
              {uses.map((slug) => {
                const component = components.get(slug)!;
                return (
                  <Link
                    key={slug}
                    href={component.url}
                    className={`rounded-sm text-fd-foreground underline-offset-4 hover:underline ${FOCUS}`}
                  >
                    {component.title}
                  </Link>
                );
              })}
            </p>
          </ScreenExample>
        ))}
      </div>
    </div>
  );
}
