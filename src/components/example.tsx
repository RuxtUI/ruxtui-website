import { ServerCodeBlock } from 'fumadocs-ui/components/codeblock.rsc';

import { Preview } from './preview';
import { getExample } from '@/lib/core';

interface ExampleProps {
  id: string;
  title: string;
  /** Tall examples, such as a card with a form. */
  tall?: boolean;
}

/** A live preview above the exact source code it runs. */
export function Example({ id, title, tall = false }: ExampleProps) {
  return (
    <div className="not-prose my-6 overflow-hidden rounded-xl border">
      <Preview example={id} title={`${title} preview`} className={tall ? 'h-[26rem]' : 'h-64'} />
      <ServerCodeBlock
        lang="rust"
        code={getExample(id).trimEnd()}
        codeblock={{
          className: 'my-0 rounded-none border-0 border-t shadow-none',
          viewportProps: { className: 'max-h-96' },
        }}
      />
    </div>
  );
}
