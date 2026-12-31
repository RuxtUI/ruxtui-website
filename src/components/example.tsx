import { ServerCodeBlock } from 'fumadocs-ui/components/codeblock.rsc';
import { ChevronRight } from 'lucide-react';

import { Preview } from './preview';
import { PreviewTabs } from './preview-tabs';
import { getExample } from '@/lib/core';

interface ExampleProps {
  id: string;
  title: string;
  /**
   * Tall examples, such as a card with a form. `popup` leaves more room below than above, and
   * `extra` fits what fills a window.
   */
  tall?: boolean | 'popup' | 'extra';
}

// The preview is centered, so hiding its top moves the component up.
const POPUP = '-mt-64 h-[42rem]';

const heightOf = (tall: ExampleProps['tall']) => {
  if (tall === 'extra') return 'h-[33rem]';
  return tall ? 'h-[26rem]' : 'h-64';
};

const CODE = 'my-0 rounded-none border-0 bg-transparent shadow-none';
const VIEWPORT = { className: 'max-h-96' };

/** A live preview and its code: first the part that matters, then the whole file on demand. */
export function Example({ id, title, tall = false }: ExampleProps) {
  const { snippet, source } = getExample(id);
  return (
    <PreviewTabs
      title={title}
      preview={
        <div className={`overflow-hidden ${heightOf(tall)}`}>
          <Preview
            example={id}
            title={`${title} preview`}
            className={tall === 'popup' ? POPUP : 'h-full'}
          />
        </div>
      }
      code={
        <>
          <ServerCodeBlock
            lang="rust"
            code={snippet}
            codeblock={{ className: `${CODE} min-h-[13.4rem]`, viewportProps: VIEWPORT }}
          />
          <details className="group border-t bg-fd-muted/50">
            <summary className="flex cursor-pointer list-none items-center gap-2 px-4 py-2.5 text-sm text-fd-muted-foreground transition-colors hover:text-fd-foreground focus-visible:ring-2 focus-visible:ring-fd-ring focus-visible:outline-none focus-visible:ring-inset motion-reduce:transition-none [&::-webkit-details-marker]:hidden">
              <ChevronRight
                aria-hidden
                className="size-4 transition-transform group-open:rotate-90 motion-reduce:transition-none"
              />
              View full example
            </summary>
            <ServerCodeBlock
              lang="rust"
              code={source.trimEnd()}
              codeblock={{ className: `${CODE} border-t`, viewportProps: VIEWPORT }}
            />
          </details>
        </>
      }
    />
  );
}
