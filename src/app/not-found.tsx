import type { Metadata } from 'next';
import Link from 'next/link';

import { docsRoute } from '@/lib/site';

export const metadata: Metadata = { title: 'Page not found' };

export default function NotFound() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-4 px-4 text-center">
      <h1 className="text-2xl font-semibold">Page not found</h1>
      <p className="text-fd-muted-foreground">The address may be wrong, or the page has moved.</p>
      <Link href={docsRoute} className="text-sm font-medium underline underline-offset-4">
        Go to the documentation
      </Link>
    </main>
  );
}
