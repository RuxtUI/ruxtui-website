import { expect, test } from 'vitest';

import { GET, POST } from '@/app/mcp/route';
import { isComponentPage } from '@/lib/components';
import { readComponent, searchComponents, searchIcons } from '@/lib/mcp';
import { mcpUrl } from '@/lib/site';
import { source } from '@/lib/source';

async function call(method: string, params: object = {}) {
  const response = await POST(
    new Request('http://localhost:3000/mcp', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json, text/event-stream',
      },
      body: JSON.stringify({ jsonrpc: '2.0', id: 1, method, params }),
    }),
  );
  const body = await response.text();
  // Clients of 2025 get the answer as an event.
  return JSON.parse(body.match(/^data: (.*)$/m)?.[1] ?? body);
}

const useTool = async (name: string, args: object = {}) =>
  (await call('tools/call', { name, arguments: args })).result;

test('introduces itself to a client', async () => {
  const { result } = await call('initialize', {
    protocolVersion: '2025-06-18',
    capabilities: {},
    clientInfo: { name: 'test', version: '1' },
  });
  expect(result.serverInfo.name).toBe('ruxtui');
  expect(result.instructions).toContain('get_component');
});

test('has only tools that read', async () => {
  const { tools } = (await call('tools/list')).result;
  expect(tools.map(({ name }: { name: string }) => name)).toEqual([
    'get_started',
    'search_components',
    'get_component',
    'search_icons',
  ]);
  for (const { annotations } of tools) expect(annotations.readOnlyHint).toBe(true);
});

test('answers with the documentation', async () => {
  expect((await useTool('get_started')).content[0].text).toContain('ruxtui::init(cx)');
  const dialog = await useTool('get_component', { name: 'Dialog' });
  expect(dialog.content[0].text).toMatch(/^# Dialog\n/);
  expect(dialog.content[0].text).toContain('on_close');
  expect((await useTool('search_components', { query: 'toast' })).content[0].text).toContain(
    '- Toast',
  );
  expect((await useTool('search_icons', { query: 'trash' })).content[0].text).toContain(
    'IconName::Trash',
  );
});

test('says what is close when a component does not exist', async () => {
  const result = await useTool('get_component', { name: 'Modal' });
  expect(result.isError).toBe(true);
  expect(result.content[0].text).toContain('- Dialog');
});

test('keeps no sessions', async () => {
  expect((await GET(new Request('http://localhost:3000/mcp'))).status).toBe(405);
});

test('reads every component by its title', async () => {
  for (const page of source.getPages().filter(isComponentPage)) {
    const text = await readComponent(page.data.title!);
    expect(text, page.url).toContain(`# ${page.data.title}`);
    expect(text, page.url).not.toMatch(/<(Example|ApiTable|IconList)/);
  }
}, 20_000);

test('takes a name in any style, and types too', async () => {
  const [first, ...others] = await Promise.all(
    ['DataTable', 'data_table', 'data-table', 'Data Table'].map(readComponent),
  );
  for (const other of others) expect(other).toBe(first);
  expect(await readComponent('ButtonVariant')).toContain('| `Outline`');
  expect(await readComponent('Webview')).toBeUndefined();
});

test.each([
  ['modal', 'Dialog'],
  ['confirm before deleting', 'Alert Dialog'],
  ['loading', 'Spinner'],
  ['chat', 'Message'],
  ['datagrid', 'Data Table'],
])('finds a component for "%s"', (query, title) => {
  expect(searchComponents(query)).toContain(`- ${title} (`);
});

test('lists every component without a query', () => {
  expect(searchComponents().split('\n')).toHaveLength(
    source.getPages().filter(isComponentPage).length,
  );
  expect(searchComponents('zzzz')).toContain('No component matches');
});

test('puts the closest icon first', () => {
  expect(searchIcons('arrow left').split('\n')[0]).toBe('IconName::ArrowLeft');
  expect(searchIcons('arrow', 3).split('\n')).toHaveLength(3);
  expect(searchIcons('zzzz')).toContain('No icon matches');
});

test('the page for assistants names every tool', async () => {
  const page = await source.getPage(['ai'])!.data.getText('processed');
  const { tools } = (await call('tools/list')).result;
  for (const { name } of tools) expect(page).toContain(`\`${name}\``);
  expect(page).toContain(new URL(mcpUrl).pathname);
});
