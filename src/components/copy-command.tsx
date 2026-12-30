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
    <div className="flex h-10 items-center gap-1 rounded-lg border bg-fd-muted/50 pr-1 pl-3.5">
      <code className="font-mono text-[0.8125rem]">{command}</code>
      <button
        type="button"
        onClick={copy}
        aria-label={`Copy ${command}`}
        className="ml-2 grid size-8 place-items-center rounded-md text-fd-muted-foreground transition-colors hover:bg-fd-muted hover:text-fd-foreground focus-visible:ring-2 focus-visible:ring-fd-ring focus-visible:outline-none"
      >
        {notice === 'Copied' ? (
          <Check aria-hidden className="size-4" />
        ) : (
          <Copy aria-hidden className="size-4" />
        )}
      </button>
      <span role="status" className="sr-only">
        {notice}
      </span>
    </div>
  );
}
