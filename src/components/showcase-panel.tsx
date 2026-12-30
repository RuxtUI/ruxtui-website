'use client';

import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { useState, type ReactNode } from 'react';

import { Preview } from './preview';
import { Segmented, VIEWS, type View } from './segmented';
import { ViewStack } from './view-stack';

export interface ShowcaseItem {
  /** Example id, such as `button/loading`. */
  id: string;
  label: string;
  url: string;
  code: ReactNode;
}

/** One example at a time, running or as code. Only the chosen one runs. */
export function ShowcasePanel({ items }: { items: ShowcaseItem[] }) {
  const [chosen, setChosen] = useState(items[0].id);
  const [view, setView] = useState<View>('preview');
  const { id, label, url, code } = items.find((item) => item.id === chosen)!;
  return (
    <div className="overflow-hidden rounded-xl border bg-fd-background">
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-b bg-fd-muted/60 px-2 py-1.5">
        <Segmented
          label="Component"
          options={items}
          value={chosen}
          onChange={setChosen}
          variant="plain"
        />
        <Segmented
          label="Example: preview or code"
          options={VIEWS}
          value={view}
          onChange={setView}
        />
      </div>
      <ViewStack
        key={id}
        view={view}
        className="h-88 sm:h-92"
        preview={
          <Preview example={id} title={`${label} preview`} start="desktop" className="h-full" />
        }
        code={code}
      />
      <Link
        href={url}
        className="flex items-center gap-1.5 border-t px-4.5 py-3 text-sm font-medium underline-offset-4 hover:underline focus-visible:ring-2 focus-visible:ring-fd-ring focus-visible:outline-none focus-visible:ring-inset"
      >
        {label} documentation
        <ArrowRight aria-hidden className="size-3.5" />
      </Link>
    </div>
  );
}
