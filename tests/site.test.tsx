import { renderToStaticMarkup } from 'react-dom/server';
import { expect, test, vi } from 'vitest';

import { ApiTable } from '@/components/api-table';
import { Example } from '@/components/example';
import { Footer } from '@/components/footer';
import { Mascot } from '@/components/mascot';
import { getMDXComponents } from '@/components/mdx';
import { Logo } from '@/components/logo';
import OpenGraphImage from '@/app/opengraph-image';
import NotFound from '@/app/not-found';
import robots, { AI_CRAWLERS } from '@/app/robots';
import sitemap from '@/app/sitemap';
import { GET as search } from '@/app/api/search/route';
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
  expect(table.replace(/<[^>]+>/g, '')).toContain('.variant(variant: BadgeVariant)');
  expect(table).toContain('>.variant</span>');
  expect(renderToStaticMarkup(<NotFound />)).toContain('href="/docs"');
  expect(getMDXComponents().Example).toBe(Example);
});

test('shows the logo in both themes and describes the artwork', () => {
  const title = renderToStaticMarkup(<Logo />);
  expect(title).toContain('class="invert dark:invert-0"');
  expect(title).toContain('alt=""');
  const hero = renderToStaticMarkup(<Mascot />);
  expect(hero.match(/alt="RuxtUI mascot/g)).toHaveLength(2);
  expect(hero).toMatch(/dark:hidden"[^>]*hero-light\.png/);
  expect(hero).toMatch(/dark:block"[^>]*hero-dark\.png/);
});

test('gives each example its preview and its source', () => {
  const { props } = Example({ id: 'button/sizes', title: 'Sizes', tall: true });
  const [code, full] = props.code.props.children;
  expect(props.preview.props.children.props).toMatchObject({
    example: 'button/sizes',
    title: 'Sizes preview',
  });
  expect(code.props.code).toMatch(/^Button::new/);
  expect(full.props.children[0].props.children).toContain('View full example');
  expect(full.props.children[1].props.code).toMatch(/^use gpui/);
});

test('leaves room for a popup below the component', () => {
  const { props } = Example({ id: 'date_picker/interaction', title: 'Date Picker', tall: 'popup' });
  expect(props.preview.props.className).toContain('overflow-hidden');
  expect(props.preview.props.children.props.className).toContain('-mt-64');
});

test('gives more height to the examples that need it', () => {
  const height = (tall?: boolean | 'extra') =>
    Example({ id: 'button/sizes', title: 'Sizes', tall }).props.preview.props.className;
  expect(height()).toContain('h-64');
  expect(height(true)).toContain('h-[26rem]');
  expect(height('extra')).toContain('h-[33rem]');
});

test('finds a component by the name of one of its methods', async () => {
  const response = await search(new Request('http://localhost/api/search?query=trailing_icon'));
  const results: { url: string }[] = await response.json();
  expect(results[0].url).toContain('/docs/components/button');
});

test('lists pages in the sitemap and creates social images', async () => {
  const entries = sitemap();
  expect(entries).toHaveLength(source.getPages().length + 3);
  const urls = entries.map(({ url }) => url);
  for (const route of ['/docs/components', '/examples', '/customize']) {
    expect(urls).toContain(`http://localhost:3000${route}`);
  }
  expect((await OpenGraphImage()).headers.get('content-type')).toBe('image/png');
  const get = (path: string[]) =>
    image.GET(new Request('http://localhost'), { params: Promise.resolve({ slug: path }) });
  expect(image.generateStaticParams()).toContainEqual({
    slug: ['components', 'button', 'image.png'],
  });
  for (const slug of [['image.png'], ['components', 'button', 'image.png']]) {
    expect((await get(slug)).headers.get('content-type')).toBe('image/png');
  }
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
  expect(open('/', 'text/markdown')).toContain('/llms.txt');
});

test('finds the public address of the site', () => {
  const vercel = { VERCEL_PROJECT_PRODUCTION_URL: 'ruxtui.vercel.app' };
  expect(resolveSiteUrl({})).toBe('http://localhost:3000');
  expect(resolveSiteUrl(vercel)).toBe('https://ruxtui.vercel.app');
  expect(resolveSiteUrl({ ...vercel, NEXT_PUBLIC_SITE_URL: 'https://ruxtui.dev' })).toBe(
    'https://ruxtui.dev',
  );
});

test('links to the project from every footer', () => {
  const footer = renderToStaticMarkup(<Footer />);
  for (const place of [
    'crates.io/crates/ruxtui',
    'docs.rs/ruxtui',
    'CONTRIBUTING.md',
    'LICENSE',
    '/docs/components',
    '/docs/theming',
    '/llms.txt',
    '/docs/changelog',
    'Apache License 2.0',
    'Signature of Nathan Nogueira',
    'https://github.com/nathannogueira',
    'linkedin.com/in/nathannogueirar',
    'Nathan Nogueira on GitHub',
    'aria-label="Brazil"',
    'aria-label="Rust"',
  ]) {
    expect(footer).toContain(place);
  }
});

test('lets search engines and AI crawlers in', () => {
  const { rules, sitemap: map } = robots();
  expect(map).toBe('http://localhost:3000/sitemap.xml');
  expect(rules).toContainEqual({ userAgent: '*', allow: '/', disallow: '/api/' });
  expect(rules).toContainEqual({ userAgent: AI_CRAWLERS, allow: '/', disallow: '/api/' });
});
