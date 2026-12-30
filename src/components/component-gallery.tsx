import Link from 'next/link';

import { ComponentArt } from './component-art';
import { ComponentFilter } from './component-filter';
import { listComponents, type ComponentEntry } from '@/lib/components';

export function ComponentCard({
  slug,
  title,
  description,
  url,
  example,
  released,
}: ComponentEntry) {
  return (
    <li className="group relative flex flex-col overflow-hidden rounded-xl border bg-fd-card transition-colors focus-within:ring-2 focus-within:ring-fd-ring hover:border-fd-foreground/25 motion-reduce:transition-none">
      <div className="h-36 border-b bg-fd-muted/60 dark:bg-fd-background">
        <ComponentArt slug={slug} title={title} example={example} />
      </div>
      <div className="flex flex-1 flex-col gap-1 p-4">
        <div className="flex items-center justify-between gap-2">
          <Link
            href={url}
            className="text-sm font-medium outline-none after:absolute after:inset-0 after:content-['']"
          >
            {title}
          </Link>
          {!released && (
            <span className="rounded-full border px-2 py-0.5 text-xs text-fd-muted-foreground">
              Next version
            </span>
          )}
        </div>
        <p className="text-sm leading-5 text-fd-muted-foreground">{description}</p>
      </div>
    </li>
  );
}

/** Every component that has a page. A new page appears here by itself. */
export async function ComponentGallery() {
  const components = await listComponents();
  const items = components.map((component) => ({
    slug: component.slug,
    category: component.category,
    text: `${component.title} ${component.description}`,
    card: <ComponentCard key={component.slug} {...component} />,
  }));
  return <ComponentFilter items={items} />;
}
