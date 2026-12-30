'use client';

import { Check, Copy } from 'lucide-react';
import { useState } from 'react';

const NOTICE_MS = 2000;

/** A command in one line, with a button that copies it. */
export function CopyCommand({ command }: { command: string }) {
  const [notice, setNotice] = useState('');

  async function copy() {
    try {
      await navigator.clipboard.writeText(command);
      setNotice('Copied');
    } catch {
      setNotice('Your browser blocked the copy');
    }
    setTimeout(() => setNotice(''), NOTICE_MS);
  }

  return (
    <div className="inline-flex">
      <button
        type="button"
        onClick={copy}
        aria-label={`Copy ${command}`}
        className="group flex h-10 cursor-pointer items-center gap-3 rounded-lg border bg-fd-muted/50 pr-2.5 pl-3.5 text-fd-foreground transition-colors hover:bg-fd-muted focus-visible:ring-2 focus-visible:ring-fd-ring focus-visible:outline-none motion-reduce:transition-none"
      >
        <code className="font-mono text-[0.8125rem]">{command}</code>
        <span className="grid size-6 place-items-center text-fd-muted-foreground transition-colors group-hover:text-fd-foreground motion-reduce:transition-none">
          {notice === 'Copied' ? (
            <Check aria-hidden className="size-4" />
          ) : (
            <Copy aria-hidden className="size-4" />
          )}
        </span>
      </button>
      <span role="status" className="sr-only">
        {notice}
      </span>
    </div>
  );
}
