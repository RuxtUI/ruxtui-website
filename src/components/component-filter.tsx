'use client';

import { Fragment, useState, type ReactNode } from 'react';

import { COMPONENT_CATEGORIES, type ComponentCategory } from '@/lib/components';

export interface GalleryItem {
  slug: string;
  category: ComponentCategory;
  card: ReactNode;
}

type Filter = 'all' | ComponentCategory;

/** Category filter over server-rendered component cards. */
export function ComponentFilter({ items }: { items: GalleryItem[] }) {
  const [selected, setSelected] = useState<Filter>('all');
  const visible = selected === 'all' ? items : items.filter((item) => item.category === selected);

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
      <div
        role="group"
        aria-label="Filter components by category"
        className="mb-5 flex flex-wrap gap-1.5"
      >
        {options.map(({ id, label, count }) => (
          <button
            key={id}
            type="button"
            aria-pressed={selected === id}
            onClick={() => setSelected(id)}
            className="inline-flex h-8 items-center gap-1.5 rounded-lg border px-3 text-sm font-medium text-fd-muted-foreground transition-colors hover:bg-fd-muted hover:text-fd-foreground focus-visible:ring-2 focus-visible:ring-fd-ring focus-visible:outline-none aria-pressed:border-fd-primary aria-pressed:bg-fd-primary aria-pressed:text-fd-primary-foreground motion-reduce:transition-none"
          >
            <span>{label}</span>
            <span className="text-xs opacity-70">{count}</span>
          </button>
        ))}
      </div>
      <ul className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,15rem),1fr))] gap-4">
        {visible.map(({ slug, card }) => (
          <Fragment key={slug}>{card}</Fragment>
        ))}
      </ul>
    </div>
  );
}
