import type { Metadata } from 'next';
import Link from 'next/link';

import { LinkButton } from '@/components/link-button';
import { Logo } from '@/components/logo';
import { Mascot } from '@/components/mascot';
import { appName, componentsRoute, docsRoute } from '@/lib/site';

export const metadata: Metadata = { title: 'Page not found' };

export default function NotFound() {
  return (
    <main className="flex flex-1 flex-col items-center px-4 py-6 text-center">
      <Link href="/" className="flex items-center gap-2.5 text-lg font-semibold">
        <Logo />
        {appName}
      </Link>
      <div className="flex flex-1 flex-col items-center justify-center py-12">
        <Mascot />
        <h1 className="mt-8 text-3xl font-semibold tracking-tight">Page not found</h1>
        <p className="mt-3 text-fd-muted-foreground">
          The address may be wrong, or the page has moved.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2.5">
          <LinkButton href={docsRoute}>Go to the documentation</LinkButton>
          <LinkButton href={componentsRoute} variant="outline">
            View components
          </LinkButton>
        </div>
      </div>
    </main>
  );
}
