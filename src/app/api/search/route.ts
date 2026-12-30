import { createFromSource } from 'fumadocs-core/search/server';

import { searchContents } from '@/lib/search';
import { source } from '@/lib/source';

export const { GET } = createFromSource(source, {
  buildIndex: async (page) => {
    const { headings, contents } = await page.data.structuredData();
    return {
      id: page.url,
      url: page.url,
      title: page.data.title,
      description: page.data.description,
      structuredData: { headings, contents: searchContents(contents) },
    };
  },
});
