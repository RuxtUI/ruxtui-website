import { flattenTree } from 'fumadocs-core/page-tree';
import { renderToStaticMarkup } from 'react-dom/server';
import { prerender } from 'react-dom/static';
import { expect, test, vi } from 'vitest';

import * as docs from '@/app/docs/[[...slug]]/page';
import { Breadcrumbs } from '@/components/breadcrumbs';
import { ComponentArt } from '@/components/component-art';
import { ComponentGallery } from '@/components/component-gallery';
import { InlineMarkdown } from '@/components/inline-markdown';
import { JsonLd } from '@/components/json-ld';
import { PageMeta, UnreleasedNote } from '@/components/page-notes';
import { CATEGORY_BY_SLUG, componentCategory, listComponents } from '@/lib/components';
import { formatDate, pageDate } from '@/lib/dates';
import { describePage } from '@/lib/pages';
import { release } from '@/lib/release';
import { source } from '@/lib/source';

vi.mock('fumadocs-ui/layouts/notebook/page', () => {
  const Pass = ({ children }: { children?: React.ReactNode }) => <div>{children}</div>;
  return {
    DocsBody: Pass,
    DocsDescription: Pass,
    DocsPage: Pass,
    DocsTitle: Pass,
    MarkdownCopyButton: Pass,
    ViewOptionsPopover: Pass,
  };
});

vi.mock('next/navigation', async (original) => ({
  ...(await original<object>()),
  notFound: () => {
    throw new Error('not found');
  },
}));

const props = (...slug: string[]) => ({
  params: Promise.resolve({ slug }),
  searchParams: Promise.resolve({}),
});

async function renderDocs(...slug: string[]) {
  const { prelude } = await prerender(await docs.default(props(...slug)));
  return new Response(prelude).text();
}

test('gives every component a card, with a drawing or its code', async () => {
  const components = await listComponents();
  expect(components.map(({ slug }) => slug)).toContain('slider');
  expect(components.map(({ slug }) => slug)).not.toContain('index');
  for (const { slug } of components) {
    expect(slug in CATEGORY_BY_SLUG, slug).toBe(true);
  }
  expect(componentCategory('unknown-component')).toBe('display');
  const html = renderToStaticMarkup(await ComponentGallery());
  for (const { url, title, example, slug } of components) {
    expect(html).toContain(`href="${url}"`);
    expect(renderToStaticMarkup(<ComponentArt {...{ slug, title, example }} />)).toMatch(
      /<(div|svg)/,
    );
  }
});

test('falls back to code or to the name for a component without a drawing', () => {
  const art = (example?: string) =>
    renderToStaticMarkup(<ComponentArt slug="new-one" title="New one" example={example} />);
  expect(art('button/sizes')).toContain('Button::new');
  expect(art()).toContain('New one');
});

test('marks only the components that crates.io does not have', async () => {
  const components = await listComponents();
  const slugs = components.map(({ slug }) => slug);
  expect(slugs).toEqual(expect.arrayContaining(release.components));
  const html = renderToStaticMarkup(await ComponentGallery());
  const waiting = components.filter(({ released }) => !released).length;
  expect(html.match(/Next version/g) ?? []).toHaveLength(waiting);
});

test('gives every page its own title and a useful description', async () => {
  const titles = new Set<string>();
  for (const page of source.getPages()) {
    const metadata = await docs.generateMetadata(props(...page.slugs));
    const { title } = metadata.openGraph!;
    titles.add(String(title));
    expect(metadata.alternates?.canonical).toBe(page.url);
    expect(metadata.description!.length, page.url).toBeGreaterThan(70);
    expect(metadata.description!.length, page.url).toBeLessThan(180);
  }
  expect(titles.size).toBe(source.getPages().length);
  expect(await docs.generateMetadata(props('components', 'button'))).toMatchObject({
    title: 'Button component for GPUI',
  });
  expect(docs.generateStaticParams().length).toBe(source.getPages().length);
});

test('lists the components of the sidebar by title', () => {
  const names = flattenTree(source.getPageTree().children).map(({ name }) => String(name));
  const components = names.slice(names.indexOf('Alert'));
  expect(components).toEqual(components.toSorted((a, b) => a.localeCompare(b)));
  expect(components.indexOf('Button')).toBeLessThan(components.indexOf('Button Group'));
});

test('describes a component page to readers and to search engines', async () => {
  const html = await renderDocs('components', 'button');
  expect(html).toContain('aria-label="Breadcrumb"');
  expect(html).toContain('"@type":"BreadcrumbList"');
  expect(html).toContain('/components/button.rs');
  expect(html).not.toContain('"@type":"FAQPage"');
  await expect(renderDocs('missing')).rejects.toThrow('not found');
}, 20_000);

test('marks the questions up only on the page that shows them', async () => {
  const html = await renderDocs('faq');
  const data = JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/)![1]);
  const faq = data['@graph'].find((thing: { '@type': string }) => thing['@type'] === 'FAQPage');
  expect(faq.mainEntity[0].name).toBe('What is RuxtUI?');
  for (const { name, acceptedAnswer } of faq.mainEntity) {
    expect(html).toContain(name.replaceAll("'", '&#x27;'));
    expect(acceptedAnswer.text).not.toMatch(/[`[\]]/);
  }
}, 20_000);

test('warns about a component that is not published yet', async () => {
  const page = source.getPage(['components', 'button-group'])!;
  expect((await describePage(page)).component).toMatchObject({
    released: release.components.includes('button-group'),
    sourceUrl: expect.stringContaining('/button_group.rs'),
  });
  expect(renderToStaticMarkup(<UnreleasedNote />)).toContain(release.version);
});

test('shows the way back and leaves the current page without a link', () => {
  const html = renderToStaticMarkup(
    <Breadcrumbs
      crumbs={[
        { name: 'Docs', url: '/docs' },
        { name: 'Theming', url: '/docs/theming' },
      ]}
    />,
  );
  expect(html).toContain('href="/docs"');
  expect(html).not.toContain('href="/docs/theming"');
  expect(renderToStaticMarkup(<Breadcrumbs crumbs={[{ name: 'Docs', url: '/docs' }]} />)).toBe('');
});

test('shows the date of a page only when it is known', () => {
  const editUrl = 'https://example.com/edit';
  const modified = new Date('2026-12-29T12:00:00Z');
  expect(formatDate(modified)).toBe('December 29, 2026');
  expect(renderToStaticMarkup(<PageMeta modified={modified} editUrl={editUrl} />)).toContain(
    'dateTime="2026-12-29"',
  );
  expect(renderToStaticMarkup(<PageMeta modified={undefined} editUrl={editUrl} />)).not.toContain(
    'Updated',
  );
  expect(
    renderToStaticMarkup(<PageMeta modified={modified} editUrl={editUrl} released={false} />),
  ).toContain('the version after');
  expect(pageDate({ data: {} })).toBeUndefined();
});

test('renders code and links inside a sentence', () => {
  const html = renderToStaticMarkup(
    <InlineMarkdown text="Call `apply` as in [Theming](/docs/theming)." />,
  );
  expect(html).toMatch(/<code[^>]*>apply<\/code>/);
  expect(html).toContain('href="/docs/theming"');
});

test('keeps structured data inside its script', () => {
  expect(renderToStaticMarkup(<JsonLd data={{ name: '</script>' }} />)).not.toContain('</script><');
  expect(renderToStaticMarkup(<JsonLd data={{ name: '</script>' }} />)).toContain(
    '\\u003c/script>',
  );
});
