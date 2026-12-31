export interface Screen {
  /** Anchor on the page. */
  id: string;
  title: string;
  description: string;
  /** Example of the Showcase that draws it. */
  example: string;
  /** Pages of the components that the example uses. */
  uses: string[];
}

export const SCREENS: Screen[] = [
  {
    id: 'editor',
    title: 'Code editor',
    description:
      'Panels that you drag and split, open files, a list of problems, a terminal and a command palette.',
    example: 'screens/editor',
    uses: ['dock', 'code-editor', 'tree', 'menubar', 'command', 'status-bar'],
  },
  {
    id: 'sales',
    title: 'Sales dashboard',
    description:
      'The numbers of a period with their charts, and a table of orders to search and sort.',
    example: 'screens/sales',
    uses: ['sidebar', 'card', 'chart', 'pie-chart', 'data-table', 'badge'],
  },
  {
    id: 'assistant',
    title: 'AI assistant',
    description:
      'Conversations, answers in Markdown that arrive in pieces and a button to stop them.',
    example: 'screens/assistant',
    uses: ['message-scroller', 'markdown', 'prompt-input', 'trace', 'shimmer', 'select'],
  },
  {
    id: 'mail',
    title: 'Mail',
    description:
      'Folders, a list with search and the open message. Archive one and undo it from the notice.',
    example: 'screens/mail',
    uses: ['sidebar', 'list-box', 'avatar', 'attachment', 'prompt-input', 'toast'],
  },
];
