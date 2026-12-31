import type { ComponentCategory } from './categories';
import { isReleased } from './release';
import { source, type DocsPage } from './source';

export const CATEGORY_BY_SLUG: Record<string, ComponentCategory> = {
  accordion: 'display',
  alert: 'feedback',
  'alert-dialog': 'overlays',
  attachment: 'display',
  autocomplete: 'forms',
  avatar: 'display',
  badge: 'display',
  breadcrumb: 'navigation',
  bubble: 'display',
  button: 'forms',
  'button-group': 'forms',
  calendar: 'forms',
  card: 'display',
  carousel: 'display',
  chart: 'display',
  checkbox: 'forms',
  'chip-group': 'display',
  'code-block': 'display',
  'code-editor': 'forms',
  collapsible: 'display',
  'color-picker': 'forms',
  combobox: 'forms',
  command: 'overlays',
  'context-menu': 'overlays',
  'copy-button': 'forms',
  'data-table': 'display',
  'date-picker': 'forms',
  'description-list': 'display',
  'desktop-notification': 'desktop',
  dialog: 'overlays',
  diff: 'display',
  dock: 'desktop',
  'document-tabs': 'desktop',
  drawer: 'overlays',
  'dropdown-button': 'forms',
  'dropdown-menu': 'overlays',
  dropzone: 'forms',
  'empty-state': 'feedback',
  field: 'forms',
  'file-field': 'forms',
  'find-bar': 'desktop',
  form: 'forms',
  'grid-layout': 'display',
  'group-box': 'display',
  'hover-card': 'overlays',
  icon: 'display',
  image: 'display',
  input: 'forms',
  'input-group': 'forms',
  'input-otp': 'forms',
  item: 'display',
  kbd: 'display',
  label: 'forms',
  link: 'navigation',
  'list-box': 'display',
  'live-region': 'feedback',
  markdown: 'display',
  marker: 'display',
  menubar: 'desktop',
  message: 'display',
  'message-scroller': 'display',
  'nav-stack': 'navigation',
  'navigation-menu': 'navigation',
  'notification-center': 'feedback',
  'number-input': 'forms',
  pagination: 'navigation',
  'pie-chart': 'display',
  popover: 'overlays',
  progress: 'feedback',
  'prompt-input': 'forms',
  'property-grid': 'desktop',
  questionnaire: 'forms',
  'radio-group': 'forms',
  rating: 'forms',
  resizable: 'display',
  'scroll-area': 'display',
  select: 'forms',
  'selectable-text': 'display',
  separator: 'display',
  settings: 'desktop',
  sheet: 'overlays',
  shimmer: 'feedback',
  'shortcut-input': 'forms',
  sidebar: 'desktop',
  skeleton: 'feedback',
  slider: 'forms',
  sortable: 'display',
  spinner: 'feedback',
  status: 'feedback',
  'status-bar': 'desktop',
  stepper: 'navigation',
  switch: 'forms',
  table: 'display',
  tabs: 'navigation',
  textarea: 'forms',
  'time-field': 'forms',
  'title-bar': 'desktop',
  toast: 'feedback',
  toggle: 'forms',
  'toggle-group': 'forms',
  'tool-window': 'desktop',
  toolbar: 'desktop',
  tooltip: 'overlays',
  trace: 'feedback',
  tree: 'display',
  typography: 'display',
  'virtual-list': 'display',
  'window-frame': 'desktop',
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
