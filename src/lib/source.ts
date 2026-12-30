import type * as PageTree from 'fumadocs-core/page-tree';
import { loader, type InferPageType } from 'fumadocs-core/source';
import { metaSchema, pageSchema } from 'fumadocs-core/source/schema';
import { defineDocs } from 'fumadocs-mdx/macro';

import { docsRoute } from './site';

const docs = defineDocs({
  dir: 'content/docs',
  docs: {
    // `seoTitle` names the topic in full for search results, where the page title alone is vague.
    schema: pageSchema.extend({ seoTitle: pageSchema.shape.title }),
    lastModified: true,
  },
  meta: { schema: metaSchema },
});

/** File names put `button-group` before `button`. Readers expect the order of the titles. */
function sortComponents(root: PageTree.Root): PageTree.Root {
  const start = root.children.findLastIndex((node) => node.type === 'separator') + 1;
  const components = root.children
    .slice(start)
    .sort((first, second) => String(first.name).localeCompare(String(second.name)));
  return { ...root, children: [...root.children.slice(0, start), ...components] };
}

export const source = loader(docs.toFumadocsSource(), {
  baseUrl: docsRoute,
  pageTree: { transformers: [{ root: sortComponents }] },
});

export type DocsPage = InferPageType<typeof source>;
