import { ServerCodeBlock } from 'fumadocs-ui/components/codeblock.rsc';
import { ChevronRight } from 'lucide-react';

import { Preview } from './preview';
import { getExample } from '@/lib/core';

interface ExampleProps {
  id: string;
  title: string;
  /** Tall examples, such as a card with a form. */
  tall?: boolean;
}

const CODE = {
  className: 'my-0 rounded-none border-0 border-t bg-fd-muted/50 shadow-none',
  viewportProps: { className: 'max-h-96' },
};

/** A live preview above its code: first the component, then the whole file on demand. */
export function Example({ id, title, tall = false }: ExampleProps) {
  const { snippet, source } = getExample(id);
  return (
    <div className="not-prose my-6 overflow-hidden rounded-xl border">
      <Preview example={id} title={`${title} preview`} className={tall ? 'h-[26rem]' : 'h-64'} />
      <ServerCodeBlock lang="rust" code={snippet} codeblock={CODE} />
      <details className="group border-t bg-fd-muted/50">
        <summary className="flex cursor-pointer list-none items-center gap-2 px-4 py-2.5 text-sm text-fd-muted-foreground transition-colors hover:text-fd-foreground focus-visible:ring-2 focus-visible:ring-fd-ring focus-visible:outline-none focus-visible:ring-inset [&::-webkit-details-marker]:hidden">
          <ChevronRight aria-hidden className="size-4 transition-transform group-open:rotate-90" />
          View full example
        </summary>
        <ServerCodeBlock lang="rust" code={source.trimEnd()} codeblock={CODE} />
      </details>
    </div>
  );
}
