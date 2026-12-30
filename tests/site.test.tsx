import type { ReactNode } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { expect, test, vi } from 'vitest';

import { ApiTable } from '@/components/api-table';
import { Example } from '@/components/example';
import { Facts } from '@/components/facts';
import { Footer } from '@/components/footer';
import { Hero } from '@/components/hero';
import { getMDXComponents } from '@/components/mdx';
import { baseOptions } from '@/lib/layout';
import OpenGraphImage from '@/app/opengraph-image';
import NotFound from '@/app/not-found';
import robots from '@/app/robots';
import sitemap from '@/app/sitemap';
import { GET as search } from '@/app/api/search/route';
import { GET as full } from '@/app/llms-full.txt/route';
import { GET as index } from '@/app/llms.txt/route';
import * as markdown from '@/app/llms.mdx/[...path]/route';
import * as image from '@/app/og/docs/[...slug]/route';
import { resolveSiteUrl } from '@/lib/site';
import { source } from '@/lib/source';
import proxy from '@/proxy';
import { NextRequest } from 'next/server';

vi.mock('next/navigation', async (original) => ({
  ...(await original<object>()),
  notFound: () => {
    throw new Error('not found');
  },
}));

test('renders API tables and the 404 page', () => {
  const table = renderToStaticMarkup(<ApiTable name="Badge" />);
  expect(table).toContain('.variant(variant: BadgeVariant)');
  expect(renderToStaticMarkup(<NotFound />)).toContain('href="/docs"');
  expect(getMDXComponents().Example).toBe(Example);
});

test('shows the logo in both themes and describes the artwork', () => {
  const title = renderToStaticMarkup(<>{baseOptions.nav?.title as ReactNode}</>);
  expect(title).toContain('class="invert dark:invert-0"');
  expect(title).toContain('alt=""');
  expect(title).toContain('RuxtUI');
  const hero = renderToStaticMarkup(<Hero />);
  expect(hero.match(/alt="RuxtUI mascot/g)).toHaveLength(2);
  expect(hero).toMatch(/dark:hidden"[^>]*hero-light\.png/);
  expect(hero).toMatch(/dark:block"[^>]*hero-dark\.png/);
});

test('gives each example its preview and its source', () => {
  const { props } = Example({ id: 'button/sizes', title: 'Sizes', tall: true });
  const [preview, code, full] = props.children;
  expect(preview.props).toMatchObject({ example: 'button/sizes', title: 'Sizes preview' });
  expect(code.props.code).toMatch(/^Button::new/);
  expect(full.props.children[0].props.children).toContain('View full example');
  expect(full.props.children[1].props.code).toMatch(/^use gpui/);
});

test('serves llms.txt and a Markdown version of every page', async () => {
  expect(await (await index()).text()).toContain('Button');
  expect(await (await full()).text()).toContain('# Dialog');
  const params = await markdown.generateStaticParams();
  expect(params).toHaveLength(source.getPages().length);
  const page = (path: string[]) =>
    markdown.GET(new Request('http://localhost'), { params: Promise.resolve({ path }) });
  const text = await (await page(['docs', 'components', 'button.md'])).text();
  expect(text).toContain('Starts an action');
  expect(text).not.toContain('<ApiTable');
  expect((await page(['docs', 'missing.md'])).status).toBe(404);
});

test('finds a component by the name of one of its methods', async () => {
  const response = await search(new Request('http://localhost/api/search?query=trailing_icon'));
  const results: { url: string }[] = await response.json();
  expect(results[0].url).toContain('/docs/components/button');
});

test('lists pages in the sitemap and creates social images', async () => {
  expect(sitemap()).toHaveLength(source.getPages().length + 1);
  expect((await OpenGraphImage()).headers.get('content-type')).toBe('image/png');
  const [{ slug }] = image.generateStaticParams();
  const get = (path: string[]) =>
    image.GET(new Request('http://localhost'), { params: Promise.resolve({ slug: path }) });
  expect((await get(slug)).headers.get('content-type')).toBe('image/png');
  await expect(get(['missing', 'image.png'])).rejects.toThrow('not found');
});

test('sends Markdown to clients that ask for it', () => {
  const open = (path: string, accept: string) =>
    proxy(new NextRequest(`http://localhost${path}`, { headers: { accept } })).headers.get(
      'x-middleware-rewrite',
    );
  expect(open('/docs/theming', 'text/markdown')).toContain('/llms.mdx/docs/theming.md');
  expect(open('/docs/theming', 'text/html')).toBeNull();
  expect(open('/docs/theming.md', 'text/markdown')).toBeNull();
});

test('finds the public address of the site', () => {
  const vercel = { VERCEL_PROJECT_PRODUCTION_URL: 'ruxtui.vercel.app' };
  expect(resolveSiteUrl({})).toBe('http://localhost:3000');
  expect(resolveSiteUrl(vercel)).toBe('https://ruxtui.vercel.app');
  expect(resolveSiteUrl({ ...vercel, NEXT_PUBLIC_SITE_URL: 'https://ruxtui.dev' })).toBe(
    'https://ruxtui.dev',
  );
});

test('links to the project from the home page', () => {
  const facts = renderToStaticMarkup(<Facts />);
  expect(facts).toContain('href="https://github.com/RuxtUI/ruxtui-core"');
  expect(facts).toContain('Windows, WebAssembly');
  const footer = renderToStaticMarkup(<Footer />);
  for (const place of ['crates.io/crates/ruxtui', 'docs.rs/ruxtui', 'CONTRIBUTING.md', 'LICENSE']) {
    expect(footer).toContain(place);
  }
});

test('points robots to the sitemap', () => {
  expect(robots().sitemap).toBe('http://localhost:3000/sitemap.xml');
});
