'use client';

import { useState, type ReactNode } from 'react';

const VIEWS = [
  { id: 'preview', label: 'Preview' },
  { id: 'code', label: 'Code' },
] as const;

interface PreviewTabsProps {
  title: string;
  preview: ReactNode;
  code: ReactNode;
}

/** Shows an example either running or as code. */
export function PreviewTabs({ title, preview, code }: PreviewTabsProps) {
  const [view, setView] = useState<(typeof VIEWS)[number]['id']>('preview');
  const showsCode = view === 'code';
  return (
    <div className="not-prose my-6 overflow-hidden rounded-xl border bg-fd-muted/70">
      <div className="flex py-1 pr-1 pl-1.5">
        <div
          role="group"
          aria-label={`${title}: preview or code`}
          className="flex gap-0.5 rounded-lg border bg-fd-background p-0.5"
        >
          {VIEWS.map(({ id, label }) => (
            <button
              key={id}
              type="button"
              aria-pressed={view === id}
              onClick={() => setView(id)}
              className="h-8 rounded-[7px] px-3.5 text-sm font-medium text-fd-muted-foreground transition-colors hover:text-fd-foreground focus-visible:ring-2 focus-visible:ring-fd-ring focus-visible:outline-none aria-pressed:bg-fd-accent aria-pressed:text-fd-foreground motion-reduce:transition-none pointer-coarse:h-11"
            >
              {label}
            </button>
          ))}
        </div>
      </div>
      <div className="relative overflow-hidden rounded-t-xl border-t bg-fd-background">
        {/* Only invisible, because a preview without a size stops and loses its state. */}
        <div className={showsCode ? 'invisible absolute inset-x-0 top-0' : undefined}>
          {preview}
        </div>
        <div hidden={!showsCode}>{code}</div>
      </div>
    </div>
  );
}
