import { flattenTree } from 'fumadocs-core/page-tree';

import { isComponentPage, listComponents } from './components';
import { expandComponents, markdownUrl, portableMarkdown } from './markdown';
import { describePage, unreleasedNote } from './pages';
import { release } from './release';
import {
  absoluteUrl,
  apiUrl,
  appName,
  componentsRoute,
  coreUrl,
  crateUrl,
  customizeRoute,
  dependencyCommand,
  docsRoute,
  examplesRoute,
  installCommand,
  developer,
  licenseName,
  licenseUrl,
  mcpUrl,
  summary,
} from './site';
import { source, type DocsPage } from './source';

/** What an assistant needs to know to write code that compiles. */
export async function usageRules(): Promise<string> {
  const installation = await source.getPage(['installation'])!.data.getText('processed');
  const program = installation.match(/^```rust[^\n]*\n([\s\S]*?)^```$/m)![1];
  return `## Rules for writing code

- Add the crates with \`${dependencyCommand}\`. RuxtUI and the application must use the same version of GPUI.
- Call \`ruxtui::init(cx)\` once, before the first window. It registers the font, the keyboard shortcuts and the theme.
- Build the root of each window from \`app_root(cx)\`. It sets the background, text color and font that components inherit.
- Components are builders, made again on every render. The view owns their state: pass the current value, change it in the callback and call \`cx.notify()\`.
- Input, Textarea and NumberInput keep their own text. Create each one once with \`cx.new\`, store the \`Entity\` in the view and add a clone of it on render.
- Style with the methods of the GPUI \`Styled\` trait. There is no HTML, CSS or Tailwind.
- Components marked "Not in ${release.version}" need the development version: \`ruxtui = { git = "${coreUrl}", branch = "develop" }\`.
- Do not guess a method. Every component page below ends with its full API.

A complete program:

\`\`\`rust
${program}\`\`\``;
}

const link = (title: string, url: string, description: string) =>
  `- [${title}](${url}): ${description}`;

async function componentLinks(): Promise<string> {
  const components = await listComponents();
  return components
    .map(({ title, url, description, released }) =>
      link(
        title,
        markdownUrl(url),
        released ? description : `${description} Not in ${release.version}, comes next.`,
      ),
    )
    .join('\n');
}

/** Every page, in the order of the sidebar. */
function orderedPages(): DocsPage[] {
  return flattenTree(source.getPageTree().children).flatMap(
    (node) => source.getNodePage(node) ?? [],
  );
}

export async function llmsIndex(): Promise<string> {
  const guides = orderedPages()
    .filter((page) => !isComponentPage(page))
    .map(({ data, url }) => link(data.title ?? appName, markdownUrl(url), data.description ?? ''));
  return `# ${appName}

> ${summary}

- Install: \`${installCommand}\`
- Latest version on crates.io: ${release.version} (${release.date}). The API can still change.
- Needs GPUI ${release.gpui} and Rust ${release.rust} or later.
- Tested on Windows and in the browser through WebAssembly. Not yet checked by hand on macOS and Linux.
- Crate: ${crateUrl}
- MCP server for assistants: ${mcpUrl}
- Everything below in one file: ${absoluteUrl('/llms-full.txt')}
- License: ${licenseName}
- Developer: ${developer}
- Independent project. It is not part of GPUI or Zed.

${await usageRules()}

## Documentation

${guides.join('\n')}

## Components

${await componentLinks()}

## Optional

${[
  link('Every page in one file', absoluteUrl('/llms-full.txt'), 'the complete documentation.'),
  link(
    'Complete applications',
    absoluteUrl(examplesRoute),
    'a server monitor, a Git client, an assistant, a mail client, preferences and a sign in, with their code.',
  ),
  link(
    'Theme builder',
    absoluteUrl(customizeRoute),
    'picks colors and corners and writes the Rust code.',
  ),
  link('Source code', coreUrl, 'the library and the Showcase application.'),
  link('crates.io', crateUrl, 'published versions.'),
  link('docs.rs', apiUrl, 'generated Rust API reference.'),
  link('License', licenseUrl, `the ${licenseName}.`),
].join('\n')}
`;
}

export async function pageMarkdown(page: DocsPage): Promise<string> {
  const { title, fullTitle, description, modified, component } = await describePage(page);
  const facts = [
    `Page: ${absoluteUrl(page.url)}`,
    `Library: ${appName}, ${component?.released === false ? 'after ' : ''}version ${release.version}`,
    modified && `Last updated: ${modified.toISOString().slice(0, 10)}`,
  ].filter(Boolean);
  const body = expandComponents(
    await page.data.getText('processed'),
    page.url === componentsRoute ? await componentLinks() : '',
  );
  return portableMarkdown(
    [
      `# ${component ? fullTitle : title}`,
      description,
      facts.map((fact) => `- ${fact}`).join('\n'),
      component && !component.released && `> ${unreleasedNote}`,
      body.trim(),
    ]
      .filter(Boolean)
      .join('\n\n') + '\n',
  );
}

export async function llmsFull(): Promise<string> {
  const pages = await Promise.all(orderedPages().map(pageMarkdown));
  return `# ${appName} documentation\n\n> ${summary}\n\n${await usageRules()}\n\n---\n\n${pages.join('\n---\n\n')}`;
}

/** The page behind a path such as `docs/components/button.md`. */
export function findMarkdownPage(path: string[]): DocsPage | undefined {
  const [root, ...slugs] = path.join('/').replace(/\.md$/, '').split('/');
  return `/${root}` === docsRoute ? source.getPage(slugs) : undefined;
}

export const markdownPaths = () =>
  source.getPages().map((page) => ({ path: `${page.url.slice(1)}.md`.split('/') }));

export function markdownResponse(text: string, canonical?: string): Response {
  const headers = new Headers({ 'Content-Type': 'text/markdown; charset=utf-8' });
  // The HTML page is the one to show in search results.
  if (canonical) headers.set('Link', `<${absoluteUrl(canonical)}>; rel="canonical"`);
  return new Response(text, { headers });
}
