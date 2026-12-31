import { prerender } from 'react-dom/static';
import { expect, test, vi } from 'vitest';

import ExamplesPage from '@/app/(home)/examples/page';
import { listComponents } from '@/lib/components';
import { getExample } from '@/lib/core';
import { SCREENS } from '@/lib/screens';

vi.mock('next-themes', () => ({ useTheme: () => ({ resolvedTheme: 'light' }) }));

test('names the components that each screen uses', async () => {
  const pages = new Map((await listComponents()).map(({ slug, title }) => [slug, title]));
  for (const { example, uses } of SCREENS) {
    const { source } = getExample(example);
    for (const slug of uses) {
      const title = pages.get(slug);
      expect(title, slug).toBeDefined();
      expect(source, `${example} uses ${slug}`).toMatch(
        new RegExp(`\\b${title!.replaceAll(' ', '')}`, 'i'),
      );
    }
  }
});

test('shows every screen with its code', async () => {
  const { prelude } = await prerender(await ExamplesPage());
  const html = await new Response(prelude).text();
  expect(html.match(/<h1/g)).toHaveLength(1);
  for (const { id } of SCREENS) {
    expect(html).toContain(`<section id="${id}"`);
    expect(html).toContain(`href="#${id}"`);
  }
  expect(html).not.toContain('\u2014');
}, 20_000);
