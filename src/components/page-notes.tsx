import { ArrowUpRight, Info } from 'lucide-react';
import Link from 'fumadocs-core/link';

import { formatDate } from '@/lib/dates';
import { unreleasedNote, type PageDetails } from '@/lib/pages';
import { release } from '@/lib/release';
import { crateUrl, docsRoute } from '@/lib/site';

/** Tells the reader when `cargo add` does not bring this component yet. */
export function UnreleasedNote() {
  return (
    <aside className="flex gap-3 rounded-xl border bg-fd-muted/50 px-4 py-3 text-sm leading-6">
      <Info aria-hidden className="mt-1 size-4 shrink-0" />
      <p>
        {unreleasedNote}{' '}
        <Link
          href={`${docsRoute}/installation#use-the-development-version`}
          className="font-medium underline underline-offset-4"
        >
          How to use it now
        </Link>
      </p>
    </aside>
  );
}

const LINK =
  'inline-flex items-center gap-1 underline-offset-4 transition-colors hover:text-fd-foreground hover:underline';

interface PageMetaProps extends Pick<PageDetails, 'modified' | 'editUrl'> {
  released?: boolean;
}

/** When the page changed, which version it is about and where to correct it. */
export function PageMeta({ modified, editUrl, released = true }: PageMetaProps) {
  return (
    <div className="mt-8 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t pt-6 text-sm text-fd-muted-foreground">
      <p>
        {modified && (
          <>
            Updated{' '}
            <time dateTime={modified.toISOString().slice(0, 10)}>{formatDate(modified)}</time>
            {', '}
          </>
        )}
        {modified ? 'for' : 'For'} {released ? '' : 'the version after '}
        <Link href={crateUrl} className="underline underline-offset-4 hover:text-fd-foreground">
          ruxtui {release.version}
        </Link>
      </p>
      <Link href={editUrl} className={LINK}>
        Edit this page
        <ArrowUpRight aria-hidden className="size-3.5" />
      </Link>
    </div>
  );
}
