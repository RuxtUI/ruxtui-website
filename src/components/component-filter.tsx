'use client';

import { Search } from 'lucide-react';
import { Fragment, useState, type ReactNode } from 'react';

import { COMPONENT_CATEGORIES, type ComponentCategory } from '@/lib/categories';

export interface GalleryItem {
  slug: string;
  category: ComponentCategory;
  /** What the search looks into. */
  text: string;
  card: ReactNode;
}

type Filter = 'all' | ComponentCategory;

const RING = 'focus-visible:ring-2 focus-visible:ring-fd-ring focus-visible:outline-none';

/** Search and category filter over server-rendered component cards. */
export function ComponentFilter({ items }: { items: GalleryItem[] }) {
  const [category, setCategory] = useState<Filter>('all');
  const [query, setQuery] = useState('');
  const search = query.trim().toLowerCase();
  const visible = items.filter(
    (item) =>
      (category === 'all' || item.category === category) &&
      item.text.toLowerCase().includes(search),
  );

  const options: { id: Filter; label: string; count: number }[] = [
    { id: 'all', label: 'All', count: items.length },
    ...COMPONENT_CATEGORIES.map(({ id, label }) => ({
      id,
      label,
      count: items.filter((item) => item.category === id).length,
    })),
  ];

  return (
    <div className="not-prose my-6">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="relative max-w-104 flex-[1_1_16rem]">
          <Search
            aria-hidden
            className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-fd-muted-foreground"
          />
          <input
            type="search"
            aria-label="Search components"
            placeholder="Search components"
            autoComplete="off"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            className={`h-10 w-full rounded-lg border bg-fd-background pr-3 pl-9 text-base placeholder:text-fd-muted-foreground sm:text-[0.9375rem] ${RING}`}
          />
        </div>
        <div
          role="group"
          aria-label="Filter components by category"
          className="flex flex-wrap gap-1.5"
        >
          {options.map(({ id, label, count }) => (
            <button
              key={id}
              type="button"
              aria-pressed={category === id}
              onClick={() => setCategory(id)}
              className={`inline-flex h-8 items-center gap-1.5 rounded-lg border px-3 text-sm font-medium text-fd-muted-foreground transition-colors hover:bg-fd-muted hover:text-fd-foreground aria-pressed:border-fd-primary aria-pressed:bg-fd-primary aria-pressed:text-fd-primary-foreground motion-reduce:transition-none ${RING}`}
            >
              <span>{label}</span>
              <span className="text-xs opacity-70">{count}</span>
            </button>
          ))}
        </div>
      </div>
      <p role="status" className="sr-only">
        {visible.length} of {items.length} components
      </p>
      {visible.length === 0 && (
        <div className="flex flex-col items-center gap-1.5 rounded-xl border border-dashed px-5 py-18 text-center">
          <p className="font-medium">No components found</p>
          <p className="text-fd-muted-foreground">Try another word, or look in every category.</p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setCategory('all');
            }}
            className={`mt-2.5 h-10 rounded-lg border px-4 text-sm font-medium transition-colors hover:bg-fd-muted motion-reduce:transition-none ${RING}`}
          >
            Clear search
          </button>
        </div>
      )}
      <ul className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,15rem),1fr))] gap-4">
        {visible.map(({ slug, card }) => (
          <Fragment key={slug}>{card}</Fragment>
        ))}
      </ul>
    </div>
  );
}
