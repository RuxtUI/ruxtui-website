import type { StructuredData } from 'fumadocs-core/mdx-plugins';

import { apiRows, icons } from './core';

type Content = StructuredData['contents'][number];

/** Makes API tables searchable by method name, and leaves the previews out of the index. */
export function searchContents(contents: Content[]): Content[] {
  return contents.flatMap(({ heading, content }) => {
    const table = content.match(/^<ApiTable name="(\w+)"/);
    if (table) {
      return apiRows(table[1]).map((row) => ({ heading, content: `${row.code}: ${row.docs}` }));
    }
    if (content.startsWith('<IconList')) {
      return { heading, content: icons.map(({ name }) => name).join(', ') };
    }
    return content.startsWith('<') ? [] : { heading, content };
  });
}
