import { ChevronRight } from 'lucide-react';
import Link from 'next/link';

import type { Crumb } from '@/lib/structured-data';

/** Nothing on the first page of the docs, which has nowhere to go back to. */
export function Breadcrumbs({ crumbs }: { crumbs: Crumb[] }) {
  if (crumbs.length < 2) return null;
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-1.5 text-sm text-fd-muted-foreground">
        {crumbs.map(({ name, url }, index) => {
          const last = index === crumbs.length - 1;
          return (
            <li key={url} className="flex items-center gap-1.5">
              {index > 0 && <ChevronRight aria-hidden className="size-3.5" />}
              {last ? (
                <span aria-current="page" className="text-fd-foreground">
                  {name}
                </span>
              ) : (
                <Link href={url} className="transition-colors hover:text-fd-foreground">
                  {name}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
