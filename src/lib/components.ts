import { isReleased } from './release';
import { source, type DocsPage } from './source';

export const COMPONENT_CATEGORIES = [
  { id: 'forms', label: 'Forms' },
  { id: 'overlays', label: 'Overlays' },
  { id: 'display', label: 'Display' },
  { id: 'navigation', label: 'Navigation' },
  { id: 'feedback', label: 'Feedback' },
] as const;

export type ComponentCategory = (typeof COMPONENT_CATEGORIES)[number]['id'];

export const CATEGORY_BY_SLUG: Record<string, ComponentCategory> = {
  accordion: 'display',
  alert: 'feedback',
  'alert-dialog': 'overlays',
  avatar: 'display',
  badge: 'display',
  breadcrumb: 'navigation',
  button: 'forms',
  'button-group': 'forms',
  calendar: 'forms',
  card: 'display',
  checkbox: 'forms',
  collapsible: 'display',
  combobox: 'forms',
  command: 'overlays',
  'context-menu': 'overlays',
  'copy-button': 'forms',
  'date-picker': 'forms',
  'description-list': 'display',
  dialog: 'overlays',
  'dropdown-button': 'forms',
  'dropdown-menu': 'overlays',
  'empty-state': 'feedback',
  field: 'forms',
  'group-box': 'display',
  'hover-card': 'overlays',
  icon: 'display',
  input: 'forms',
  'input-group': 'forms',
  item: 'display',
  kbd: 'display',
  label: 'forms',
  link: 'navigation',
  'live-region': 'feedback',
  'number-input': 'forms',
  pagination: 'navigation',
  popover: 'overlays',
  progress: 'feedback',
  'radio-group': 'forms',
  rating: 'forms',
  resizable: 'display',
  'scroll-area': 'display',
  select: 'forms',
  separator: 'display',
  sheet: 'overlays',
  skeleton: 'feedback',
  slider: 'forms',
  spinner: 'feedback',
  stepper: 'navigation',
  switch: 'forms',
  table: 'display',
  tabs: 'navigation',
  textarea: 'forms',
  toast: 'feedback',
  toggle: 'forms',
  'toggle-group': 'forms',
  tooltip: 'overlays',
};

export function componentCategory(slug: string): ComponentCategory {
  return CATEGORY_BY_SLUG[slug] ?? 'display';
}

export interface ComponentEntry {
  slug: string;
  title: string;
  description: string;
  url: string;
  /** The first example of the page. */
  example: string | undefined;
  released: boolean;
  category: ComponentCategory;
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
    .map(async (page) => {
      const slug = page.slugs[1];
      return {
        slug,
        title: page.data.title ?? slug,
        description: page.data.description ?? '',
        url: page.url,
        example: await firstExample(page),
        released: isReleased(slug),
        category: componentCategory(slug),
      };
    });
  return (await Promise.all(entries)).sort((first, second) =>
    first.title.localeCompare(second.title),
  );
}
