import { isReleased } from './release';
import { source, type DocsPage } from './source';

export interface ComponentEntry {
  slug: string;
  title: string;
  description: string;
  url: string;
  /** The first example of the page. */
  example: string | undefined;
  released: boolean;
}

export function isComponentPage(page: { slugs: string[] }): boolean {
  return page.slugs[0] === 'components' && page.slugs.length === 2;
}

export async function firstExample(page: DocsPage): Promise<string | undefined> {
  return (await page.data.getText('raw')).match(/<Example id="([^"]+)"/)?.[1];
}

/** Every component with a page, in alphabetical order. */
export async function listComponents(): Promise<ComponentEntry[]> {
  const entries = source
    .getPages()
    .filter(isComponentPage)
    .map(async (page) => ({
      slug: page.slugs[1],
      title: page.data.title ?? page.slugs[1],
      description: page.data.description ?? '',
      url: page.url,
      example: await firstExample(page),
      released: isReleased(page.slugs[1]),
    }));
  return (await Promise.all(entries)).sort((first, second) =>
    first.title.localeCompare(second.title),
  );
}
