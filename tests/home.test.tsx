import { prerender } from 'react-dom/static';
import { expect, test, vi } from 'vitest';

import Home from '@/app/(home)/page';
import { TAB_EXAMPLES } from '@/components/showcase-tabs';
import { listComponents } from '@/lib/components';
import { getExample } from '@/lib/core';

vi.mock('next-themes', () => ({ useTheme: () => ({ resolvedTheme: 'light' }) }));

async function renderHome() {
  const { prelude } = await prerender(<Home />);
  return new Response(prelude).text();
}

test('says what RuxtUI is and shows its components', async () => {
  const html = await renderHome();
  expect(html.match(/<h1/g)).toHaveLength(1);
  expect(html).toContain('Rust and GPUI</h1>');
  expect(html).toContain('cargo add ruxtui');
  const count = (await listComponents()).length;
  expect(html).toContain(`${count} components, one look`);
  expect(html).toContain('href="/docs/changelog"');
  expect(html).toContain('href="/docs/components/dialog"');
  expect(html).toContain('"@type":"SoftwareSourceCode"');
  expect(html).toContain('"@type":"Person"');
  expect(html).toContain('<details');
  expect(html).toContain('What is RuxtUI?');
  expect(html).not.toContain('\u2014');
}, 20_000);

test('uses examples that exist', () => {
  TAB_EXAMPLES.forEach(({ id }) => expect(() => getExample(id)).not.toThrow());
});
