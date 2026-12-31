import { McpServer } from '@modelcontextprotocol/server';
import { z } from 'zod';

import icons from '@/generated/icons.json';

import { componentCategory, isComponentPage } from './components';
import { apiItems } from './core';
import { usageRules } from './llms';
import { apiTable, expandComponents, markdownUrl, portableMarkdown } from './markdown';
import { unreleasedNote } from './pages';
import { isReleased, release } from './release';
import { absoluteUrl, appName, summary } from './site';
import { source, type DocsPage } from './source';

const MAX_ICONS = 50;

/** Other names for what people look for. */
const ALSO_CALLED: Record<string, string> = {
  'alert-dialog': 'confirm confirmation modal',
  attachment: 'file upload',
  autocomplete: 'suggestions typeahead',
  'chip-group': 'tags tokens',
  combobox: 'autocomplete multiselect searchable dropdown',
  command: 'palette launcher spotlight',
  'data-table': 'datagrid grid',
  'desktop-notification': 'system native notification',
  dialog: 'modal popup window',
  'dropdown-menu': 'actions options kebab',
  dropzone: 'upload drag drop files',
  'empty-state': 'blank placeholder',
  'file-field': 'path picker browse upload',
  input: 'text field textbox',
  'input-otp': 'pin verification code',
  'list-box': 'listview',
  markdown: 'rich text',
  menubar: 'main menu',
  'message-scroller': 'chat conversation',
  message: 'chat conversation',
  'number-input': 'spinbox stepper',
  progress: 'loading bar',
  'prompt-input': 'chat composer message',
  resizable: 'split splitter panes',
  select: 'dropdown picker',
  settings: 'preferences options',
  sheet: 'side panel drawer slideover',
  shimmer: 'loading',
  sidebar: 'navigation',
  skeleton: 'loading placeholder',
  sortable: 'reorder drag drop',
  spinner: 'loading activity loader',
  stepper: 'wizard steps',
  switch: 'toggle',
  textarea: 'multiline text field',
  toast: 'snackbar notification',
  typography: 'heading paragraph text code',
  'virtual-list': 'infinite large list',
};

const words = (text: string): string[] => text.toLowerCase().match(/[a-z0-9]+/g) ?? [];

/** `DataTable`, `data_table` and `Data Table` are all `data-table`. */
const toSlug = (name: string) => words(name.replace(/([a-z0-9])([A-Z])/g, '$1 $2')).join('-');

const componentPages = () => source.getPages().filter(isComponentPage);

const describe = ({ slugs: [, slug], data }: DocsPage) =>
  `- ${data.title} (\`${slug}\`, ${componentCategory(slug)}): ${data.description}${
    isReleased(slug) ? '' : ` Not in ${release.version}, comes next.`
  }`;

function score(page: DocsPage, query: string[]): number {
  const slug = page.slugs[1];
  const names = words(slug);
  const others = words(ALSO_CALLED[slug] ?? '');
  const description = words(page.data.description ?? '');
  return query.reduce((total, word) => {
    const found = (list: string[]) => list.some((entry) => entry.startsWith(word));
    if (names.includes(word)) return total + 5;
    if (found(names)) return total + 3;
    if (found(others)) return total + 2;
    return found(description) ? total + 1 : total;
  }, 0);
}

export function searchComponents(query = ''): string {
  const asked = words(query);
  const pages = componentPages();
  if (asked.length === 0) return pages.map(describe).join('\n');
  const found = pages
    .map((page) => ({ page, points: score(page, asked) }))
    .filter(({ points }) => points > 0)
    .sort((first, second) => second.points - first.points)
    .slice(0, 12);
  return found.length === 0
    ? `No component matches "${query}". Call this tool without a query to see all of them.`
    : found.map(({ page }) => describe(page)).join('\n');
}

/** The page of a component, or the API of a type that belongs to one. */
export async function readComponent(name: string): Promise<string | undefined> {
  const slug = toSlug(name);
  const page = source.getPage(['components', slug]);
  if (page) {
    // The dates and the raw file of a page only exist while the site is built.
    const body = expandComponents(await page.data.getText('processed'));
    return portableMarkdown(
      [
        `# ${page.data.title}`,
        page.data.description,
        `Page: ${markdownUrl(page.url)}`,
        !isReleased(slug) && `> ${unreleasedNote}`,
        body.trim(),
      ]
        .filter(Boolean)
        .join('\n\n'),
    );
  }
  const type = Object.keys(apiItems).find((item) => toSlug(item) === slug);
  return type && `# ${type}\n\n${apiItems[type].docs}\n\n${apiTable(type)}`;
}

export function searchIcons(query: string, limit = 20): string {
  const asked = words(query);
  const found = icons
    .map(({ name, constant }) => {
      const parts = words(name);
      const matches = asked.filter((word) => parts.some((part) => part.startsWith(word))).length;
      return { constant, matches, extra: parts.length };
    })
    .filter(({ matches }) => matches > 0)
    .sort((first, second) => second.matches - first.matches || first.extra - second.extra)
    .slice(0, limit);
  return found.length === 0
    ? `No icon matches "${query}". The names are the ones of Lucide, in English.`
    : found.map(({ constant }) => `IconName::${constant}`).join('\n');
}

const text = (value: string, isError = false) => ({
  content: [{ type: 'text' as const, text: value }],
  isError,
});

export function createServer(): McpServer {
  const server = new McpServer(
    { name: 'ruxtui', title: appName, version: release.version, websiteUrl: absoluteUrl('/') },
    {
      instructions: `${summary} Call get_started before you write the first code. Read a component with get_component before you use it, and do not guess a method.`,
    },
  );
  const annotations = { readOnlyHint: true, idempotentHint: true, openWorldHint: false };

  server.registerTool(
    'get_started',
    {
      title: 'Get started',
      description: `How to set up ${appName} in a Rust application, with the rules for writing code and a complete program.`,
      annotations,
    },
    async () => text(await usageRules()),
  );
  server.registerTool(
    'search_components',
    {
      title: 'Search components',
      description:
        'Finds the component for a need, such as "confirm before deleting" or "file upload". Without a query it lists all of them.',
      inputSchema: z.object({
        query: z.string().max(200).optional().describe('What the interface needs, in English'),
      }),
      annotations,
    },
    async ({ query }) => text(searchComponents(query)),
  );
  server.registerTool(
    'get_component',
    {
      title: 'Read a component',
      description:
        'Usage, complete examples and the full API of a component, such as "Dialog" or "data-table". It also takes a type that goes with one, such as "MenuEntry" or "ButtonVariant".',
      inputSchema: z.object({
        name: z.string().min(1).max(100).describe('Name of the component or type'),
      }),
      annotations,
    },
    async ({ name }) => {
      const found = await readComponent(name);
      return found
        ? text(found)
        : text(
            `There is no "${name}" in ${appName}. The closest:\n${searchComponents(name)}`,
            true,
          );
    },
  );
  server.registerTool(
    'search_icons',
    {
      title: 'Search icons',
      description:
        'Finds the Rust constants of Lucide icons by name, such as "trash" or "arrow left".',
      inputSchema: z.object({
        query: z.string().min(1).max(100).describe('Words of the name, in English'),
        limit: z.number().int().min(1).max(MAX_ICONS).optional(),
      }),
      annotations,
    },
    async ({ query, limit }) => text(searchIcons(query, limit)),
  );
  return server;
}
