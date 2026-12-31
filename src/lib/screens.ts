export interface Screen {
  /** Anchor on the page. */
  id: string;
  title: string;
  description: string;
  /** Example of the Showcase that draws it. */
  example: string;
  /** Pages of the components that the example uses. */
  uses: string[];
  /** Goes next to another one where there is room. */
  half?: boolean;
}

export const SCREENS: Screen[] = [
  {
    id: 'monitor',
    title: 'Server monitor',
    description: 'Numbers, charts and a table that change with the period.',
    example: 'screens/monitor',
    uses: ['sidebar', 'card', 'chart', 'pie-chart', 'table', 'badge'],
  },
  {
    id: 'source_control',
    title: 'Source control',
    description: 'Changed files, what changed in each one and a commit.',
    example: 'screens/source_control',
    uses: ['toolbar', 'tabs', 'checkbox', 'diff', 'textarea', 'status-bar'],
  },
  {
    id: 'assistant',
    title: 'Assistant',
    description:
      'A conversation that shows what it did before it answers, with a chart in the reply.',
    example: 'screens/assistant',
    uses: ['message', 'trace', 'markdown', 'chart', 'prompt-input'],
  },
  {
    id: 'mail',
    title: 'Mail',
    description: 'Folders, a list to search and the open email with a field to reply.',
    example: 'screens/mail',
    uses: ['sidebar', 'input-group', 'avatar', 'attachment', 'toolbar'],
  },
  {
    id: 'preferences',
    title: 'Preferences',
    description: 'Pages with a search. The theme changes at once.',
    example: 'screens/preferences',
    uses: ['settings', 'slider', 'toggle-group', 'select', 'kbd'],
    half: true,
  },
  {
    id: 'sign_in',
    title: 'Sign in',
    description: 'An email or a passkey, then a code with six digits.',
    example: 'screens/sign_in',
    uses: ['card', 'field', 'input-otp', 'checkbox'],
    half: true,
  },
];
