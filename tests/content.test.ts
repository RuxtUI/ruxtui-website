import { existsSync, readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';

import { expect, test } from 'vitest';

import api from '@/generated/api.json';
import { apiRows, exampleIds, getApi, getExample, icons } from '@/lib/core';
import { expandComponents } from '@/lib/markdown';
import { searchContents } from '@/lib/search';

const root = 'content/docs';
const pages = readdirSync(root, { recursive: true, encoding: 'utf8' })
  .filter((file) => file.endsWith('.mdx'))
  .map((file) => ({ file, text: readFileSync(path.join(root, file), 'utf8') }));
const all = pages.map(({ text }) => text).join('\n');
const used = (pattern: RegExp) => [...all.matchAll(pattern)].map(([, value]) => value);

test('shows every example exactly once', () => {
  expect(used(/<Example id="([^"]+)"/g).sort()).toEqual([...exampleIds].sort());
});

test('documents every component of the library', () => {
  const documented = new Set(used(/<ApiTable name="(\w+)"/g));
  documented.forEach((name) => expect(() => getApi(name)).not.toThrow());
  // Icon is explained through the buttons that use it, TextSize is only a pair of numbers and
  // ThemeMode has two self-explanatory values.
  const omitted = ['Icon', 'TextSize', 'ThemeMode'];
  const missing = Object.keys(api.items).filter((name) => !documented.has(name));
  expect(missing.sort()).toEqual(omitted);
});

test('describes every row of the API', () => {
  for (const name of Object.keys(api.items)) {
    for (const row of apiRows(name)) expect(row.docs, `${name} ${row.code}`).not.toBe('');
  }
});

test('has descriptions, working links and no em dashes', () => {
  const routes = new Set(
    pages.map(({ file }) =>
      `/docs/${file.replaceAll('\\', '/').replace(/(index)?\.mdx$/, '')}`.replace(/\/$/, ''),
    ),
  );
  for (const { file, text } of pages) {
    expect(text, file).toMatch(/^---\r?\ntitle: .+\r?\ndescription: .+\r?\n---/);
    expect(text, file).not.toContain('\u2014');
  }
  used(/\]\((\/docs[^)#]*)/g).forEach((link) => expect(routes).toContain(link));
});

test('uses the colors of the library theme', () => {
  const css = readFileSync('src/app/global.css', 'utf8');
  expect(css).toContain('--radius-lg: 10px');
  const themeColors = getApi('ThemeColors').members.map(({ name }) => name);
  const names = [...css.matchAll(/--color-fd-([a-z-]+):/g)].map(([, name]) =>
    name.replaceAll('-', '_'),
  );
  // Names that only the site framework has.
  const extra = ['popover', 'popover_foreground', 'accent', 'accent_foreground'];
  names
    .filter((name) => !extra.includes(name))
    .forEach((name) => expect(themeColors).toContain(name));
});

test('names the site in the manifest and has its icons', () => {
  const manifest = JSON.parse(readFileSync('src/app/manifest.json', 'utf8'));
  expect(manifest.name).toBe('RuxtUI');
  for (const { src } of manifest.icons) expect(existsSync(`public${src}`), src).toBe(true);
});

test('rejects unknown examples and API items', () => {
  expect(() => getExample('button/missing')).toThrow('pnpm sync');
  expect(() => getApi('Missing')).toThrow('pnpm sync');
});

test('replaces components with text in Markdown pages', () => {
  const markdown = expandComponents(
    '<Example id="button/sizes" title="Sizes" tall />\n\n<ApiTable name="Badge" />\n\n<IconList />',
  );
  expect(markdown).toContain(`\`\`\`rust\n${getExample('button/sizes').trimEnd()}\n\`\`\``);
  expect(markdown).toContain('| `Badge::new(label: impl Into<SharedString>)` |');
  expect(markdown).toContain(`- \`${icons[0].name}\``);
  expect(markdown).not.toMatch(/<(Example|ApiTable|IconList)/);
});

test('indexes API methods and leaves previews out of the search', () => {
  const heading = 'api';
  const contents = searchContents([
    { heading, content: '<Example id="button/sizes" />' },
    { heading, content: '<ApiTable name="Badge" />' },
    { heading, content: '<IconList />' },
    { heading, content: 'Plain text' },
  ]).map(({ content }) => content);
  expect(contents[0]).toMatch(/^Badge::new/);
  expect(contents.at(-2)).toContain('Check');
  expect(contents.at(-1)).toBe('Plain text');
  expect(contents.join()).not.toContain('<Example');
});
