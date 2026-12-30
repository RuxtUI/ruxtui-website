import { ServerCodeBlock } from 'fumadocs-ui/components/codeblock.rsc';
import { Tabs, TabsContent, TabsList, TabsTrigger } from 'fumadocs-ui/components/tabs';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

import { Preview } from './preview';
import { getExample } from '@/lib/core';
import { componentsRoute } from '@/lib/site';

export const TAB_EXAMPLES = [
  { label: 'Button', example: 'button/loading', page: 'button' },
  { label: 'Card', example: 'card/composition', page: 'card' },
  { label: 'Select', example: 'select/basic', page: 'select' },
  { label: 'Dialog', example: 'dialog/confirmation', page: 'dialog' },
];

/** Code beside the component that it draws. Only the open tab runs. */
export function ShowcaseTabs() {
  return (
    <Tabs
      defaultValue={TAB_EXAMPLES[0].example}
      className="not-prose my-0 overflow-hidden rounded-xl border bg-fd-background"
    >
      <TabsList className="flex h-12 items-stretch gap-1 overflow-x-auto border-b bg-fd-muted/50 px-2 text-fd-muted-foreground">
        {TAB_EXAMPLES.map(({ label, example }) => (
          <TabsTrigger
            key={example}
            value={example}
            className="inline-flex items-center border-b-2 border-transparent px-3 text-sm font-medium whitespace-nowrap transition-colors hover:text-fd-foreground focus-visible:ring-2 focus-visible:ring-fd-ring focus-visible:outline-none focus-visible:ring-inset data-[active]:border-fd-primary data-[active]:text-fd-foreground"
          >
            {label}
          </TabsTrigger>
        ))}
      </TabsList>
      {TAB_EXAMPLES.map(({ label, example, page }) => (
        <TabsContent key={example} value={example} className="rounded-none bg-transparent p-0">
          <div className="grid lg:grid-cols-2">
            <div className="flex min-w-0 flex-col bg-fd-muted/50 lg:h-[27rem] lg:border-r">
              <ServerCodeBlock
                lang="rust"
                code={getExample(example).snippet}
                codeblock={{
                  className: 'my-0 min-h-0 flex-1 rounded-none border-0 bg-transparent shadow-none',
                  viewportProps: { className: 'max-h-80 lg:max-h-[23.5rem]' },
                }}
              />
              <Link
                href={`${componentsRoute}/${page}`}
                className="flex items-center gap-1.5 border-t px-4 py-3 text-sm font-medium hover:underline focus-visible:ring-2 focus-visible:ring-fd-ring focus-visible:outline-none focus-visible:ring-inset"
              >
                {label} documentation
                <ArrowRight aria-hidden className="size-4" />
              </Link>
            </div>
            <Preview
              example={example}
              title={`${label} preview`}
              start="desktop"
              className="h-56 border-t lg:h-[27rem] lg:border-t-0"
            />
          </div>
        </TabsContent>
      ))}
    </Tabs>
  );
}
