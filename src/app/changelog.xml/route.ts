import { parseReleases, releaseFeed } from '@/lib/changelog';
import { source } from '@/lib/source';

export const dynamic = 'force-static';

export async function GET() {
  const changelog = await source.getPage(['changelog'])!.data.getText('raw');
  return new Response(releaseFeed(parseReleases(changelog)), {
    headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' },
  });
}
