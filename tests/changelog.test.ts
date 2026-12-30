import { expect, test } from 'vitest';

import { GET } from '@/app/changelog.xml/route';
import { parseReleases, releaseFeed } from '@/lib/changelog';
import { describePage } from '@/lib/pages';
import { release } from '@/lib/release';
import { source } from '@/lib/source';

test('reads the versions that have a date', () => {
  const text = `## Next version\n\n- Soon.\n\n## 0.2.0 - 2027-01-02\n\n### Added\n\n- \`A<B>\`.\n\n## 0.1.0 - 2026-12-29\n\nFirst.\n`;
  const releases = parseReleases(text);
  expect(releases).toEqual([
    { version: '0.2.0', date: '2027-01-02', notes: '### Added\n\n- `A<B>`.' },
    { version: '0.1.0', date: '2026-12-29', notes: 'First.' },
  ]);
  const feed = releaseFeed(releases);
  expect(feed).toContain('<pubDate>Sat, 02 Jan 2027 00:00:00 GMT</pubDate>');
  expect(feed).toContain('A&#60;B&#62;');
  expect(feed).not.toContain('Soon');
});

test('serves a feed with the version on crates.io', async () => {
  const response = await GET();
  expect(response.headers.get('content-type')).toContain('application/rss+xml');
  expect(await response.text()).toContain(`<title>RuxtUI ${release.version}</title>`);
});

test('sends corrections of the changelog to the library', async () => {
  const page = source.getPage(['changelog']);
  expect((await describePage(page!)).editUrl).toContain('ruxtui-core/blob/develop/CHANGELOG.md');
});
