import { readFileSync } from 'node:fs';

import { expect, test } from 'vitest';

import { GET as full } from '@/app/llms-full.txt/route';
import * as markdown from '@/app/llms.mdx/[...path]/route';
import { GET as index } from '@/app/llms.txt/route';
import { listComponents } from '@/lib/components';
import { plainText, portableMarkdown } from '@/lib/markdown';
import { dependencyCommand } from '@/lib/site';
import { source } from '@/lib/source';

const open = (...path: string[]) =>
  markdown.GET(new Request('http://localhost'), { params: Promise.resolve({ path }) });

test('describes the project and links every page in llms.txt', async () => {
  const response = await index();
  expect(response.headers.get('content-type')).toContain('text/markdown');
  const text = await response.text();
  expect(text).toMatch(/^# RuxtUI\n\n> /);
  expect(text).toContain('Not yet checked by hand on macOS and Linux');
  expect(text).toContain('Everything below in one file: http://localhost:3000/llms-full.txt');
  for (const { url } of source.getPages()) {
    expect(text).toContain(`(http://localhost:3000${url}.md)`);
  }
});

test('starts with the rules for writing code and a complete program', async () => {
  for (const { GET } of [{ GET: index }, { GET: full }]) {
    const [rules] = (await (await GET()).text()).split('\n## Documentation');
    expect(rules).toContain('ruxtui::init(cx)');
    expect(rules).toMatch(/```rust\nuse gpui[\s\S]*fn main\(\)[\s\S]*\n```/);
  }
  expect(readFileSync('content/docs/installation.mdx', 'utf8')).toContain(dependencyCommand);
}, 20_000);

test('puts the complete documentation in one file', async () => {
  const text = await (await full()).text();
  for (const { title } of await listComponents()) {
    expect(text).toContain(`# ${title} component for GPUI`);
  }
}, 20_000);

test('has a Markdown version of every page that points to the original', async () => {
  const params = markdown.generateStaticParams();
  expect(params).toHaveLength(source.getPages().length);
  for (const { path } of params) {
    const response = await open(...path);
    expect(response.status, path.join('/')).toBe(200);
    expect(response.headers.get('link')).toMatch(/^<http.*>; rel="canonical"$/);
    const text = await response.text();
    expect(text).not.toMatch(/^<(Example|ApiTable|IconList|ComponentGallery)/m);
    expect(text).not.toMatch(/\]\(\/docs/);
  }
  const button = await (await open('docs', 'components', 'button.md')).text();
  expect(button).toContain('Page: http://localhost:3000/docs/components/button');
  expect(await (await open('docs', 'components.md')).text()).toContain('/docs/components/card.md');
  expect((await open('docs', 'missing.md')).status).toBe(404);
  expect((await open('other', 'button.md')).status).toBe(404);
});

test('makes Markdown portable and plain', () => {
  expect(portableMarkdown('## Usage [#usage]\nSee [Input](/docs/components/input#api).')).toBe(
    '## Usage\nSee [Input](http://localhost:3000/docs/components/input.md).',
  );
  expect(portableMarkdown('[Out](https://gpui.rs/docs/)')).toBe('[Out](https://gpui.rs/docs/)');
  expect(plainText('Run `cargo`,\nthen read [this](/docs). [#run]')).toBe(
    'Run cargo, then read this.',
  );
});
