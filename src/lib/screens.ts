export interface Screen {
  /** Anchor on the page. */
  id: string;
  title: string;
  description: string;
  /** Example of the Showcase that draws it. */
  example: string;
  wide: boolean;
  /** Pages of the components that the example uses. */
  uses: string[];
}

export const SCREENS: Screen[] = [
  {
    id: 'files',
    title: 'Files',
    description: 'Search and filters over a table, with a message for when nothing matches.',
    example: 'screens/files',
    wide: true,
    uses: ['input-group', 'toggle-group', 'table', 'empty-state'],
  },
  {
    id: 'preferences',
    title: 'Preferences',
    description: 'Settings that change the app at once: the theme select applies to every window.',
    example: 'screens/preferences',
    wide: false,
    uses: ['group-box', 'select', 'slider', 'switch', 'toast'],
  },
  {
    id: 'sign-in',
    title: 'Sign in',
    description: 'One field, a clear error and a second step after the link is sent.',
    example: 'screens/sign_in',
    wide: false,
    uses: ['card', 'field', 'input', 'checkbox'],
  },
  {
    id: 'monitor',
    title: 'System monitor',
    description: 'Numbers at a glance, with the details in a table below.',
    example: 'screens/monitor',
    wide: true,
    uses: ['card', 'progress', 'table', 'badge'],
  },
];
