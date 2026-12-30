import { firstExample, isComponentPage } from './components';
import { pageDate } from './dates';
import { isReleased, release } from './release';
import {
  appName,
  changelogRoute,
  changelogUrl,
  componentsRoute,
  coreUrl,
  docsRoute,
  getPageImageUrl,
  websiteUrl,
} from './site';
import type { DocsPage } from './source';
import type { Crumb } from './structured-data';

export interface PageDetails {
  title: string;
  /** The title for search results and shared links, which appear without the site around them. */
  fullTitle: string;
  description: string;
  /** The description for search results, long enough to say what the page has. */
  fullDescription: string;
  crumbs: Crumb[];
  image: string;
  modified: Date | undefined;
  editUrl: string;
  component: { example: string | undefined; released: boolean; sourceUrl: string } | undefined;
}

/** Everything about a page that its layout, metadata, social image and Markdown share. */
export async function describePage(page: DocsPage): Promise<PageDetails> {
  const { title = appName, description = '', seoTitle } = page.data;
  const details = {
    title,
    description,
    crumbs: [{ name: 'Docs', url: docsRoute }],
    image: getPageImageUrl(page).url,
    modified: pageDate(page),
    editUrl:
      page.url === changelogRoute
        ? changelogUrl
        : `${websiteUrl}/blob/develop/content/docs/${page.path}`,
  };
  if (page.slugs.length > 0) details.crumbs.push({ name: title, url: page.url });
  if (!isComponentPage(page)) {
    return {
      ...details,
      fullTitle: seoTitle ?? title,
      fullDescription: description,
      component: undefined,
    };
  }
  details.crumbs.splice(1, 0, { name: 'Components', url: componentsRoute });
  const slug = page.slugs[1];
  return {
    ...details,
    fullTitle: `${title} component for GPUI`,
    fullDescription: `${description} A native ${title} component for GPUI apps in Rust, with a live preview, examples and the full API.`,
    component: {
      example: await firstExample(page),
      released: isReleased(slug),
      sourceUrl: `${coreUrl}/blob/develop/crates/ruxtui/src/components/${slug.replaceAll('-', '_')}.rs`,
    },
  };
}

/** What a reader has to know before using a component that is newer than the crate. */
export const unreleasedNote = `This component is not in ${appName} ${release.version}. It comes with the next version. Until then, use the develop branch of the repository.`;
