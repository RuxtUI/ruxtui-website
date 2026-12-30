import { apiRows, getExample } from './core';
import icons from '@/generated/icons.json';

const component = (name: string) => new RegExp(`<${name}\\b([^>]*?)/>`, 'g');
const attribute = (attributes: string, name: string) =>
  attributes.match(new RegExp(`${name}="([^"]*)"`))?.[1] ?? '';

/** Replaces the interactive parts of a page with text that reads well on its own. */
export function expandComponents(markdown: string): string {
  return markdown
    .replace(component('Example'), (_, attributes: string) => {
      return `\`\`\`rust\n${getExample(attribute(attributes, 'id')).source.trimEnd()}\n\`\`\``;
    })
    .replace(component('ApiTable'), (_, attributes: string) => {
      const rows = apiRows(attribute(attributes, 'name')).map(
        ({ code, docs }) => `| \`${code}\` | ${docs.replace(/\s*\n\s*/g, ' ')} |`,
      );
      return ['| Item | Description |', '|---|---|', ...rows].join('\n');
    })
    .replace(component('IconList'), () =>
      icons.map(({ constant }) => `\`${constant}\``).join(', '),
    );
}
