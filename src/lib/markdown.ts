import { apiHeading, apiRows, getExample } from './core';
import { absoluteUrl, docsRoute } from './site';
import icons from '@/generated/icons.json';

const component = (name: string) => new RegExp(`<${name}\\b([^>]*?)/>`, 'g');
const attribute = (attributes: string, name: string) =>
  attributes.match(new RegExp(`${name}="([^"]*)"`))?.[1] ?? '';

export function apiTable(name: string): string {
  const rows = apiRows(name).map(
    ({ code, docs }) => `| \`${code}\` | ${docs.replace(/\s*\n\s*/g, ' ')} |`,
  );
  return [`| ${apiHeading(name)} | Description |`, '|---|---|', ...rows].join('\n');
}

/** Replaces the interactive parts of a page with text that reads well on its own. */
export function expandComponents(markdown: string, componentList = ''): string {
  return markdown
    .replace(component('Example'), (_, attributes: string) => {
      return `\`\`\`rust\n${getExample(attribute(attributes, 'id')).source.trimEnd()}\n\`\`\``;
    })
    .replace(component('ApiTable'), (_, attributes: string) =>
      apiTable(attribute(attributes, 'name')),
    )
    .replace(component('IconList'), () => icons.map(({ constant }) => `\`${constant}\``).join(', '))
    .replace(component('ComponentGallery'), () => componentList);
}

/** Address of the Markdown version of a docs page. */
export function markdownUrl(path: string): string {
  return absoluteUrl(`${path}.md`);
}

/** Makes links work outside the site, and drops the ids that Fumadocs adds to headings. */
export function portableMarkdown(markdown: string): string {
  return markdown
    .replace(/^(#{1,6} .*?)\s*\[#[^\]]+\]$/gm, '$1')
    .replace(
      new RegExp(`\\]\\((${docsRoute}(?:/[^)#\\s]*)?)(?:#[^)]*)?\\)`, 'g'),
      (_, path: string) => `](${markdownUrl(path)})`,
    );
}

/** Keeps the words of a short Markdown text and nothing else. */
export function plainText(markdown: string): string {
  return markdown
    .replace(/\s*\[#[^\]]+\]$/gm, '')
    .replace(/^```.*$/gm, '')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/[`*]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}
