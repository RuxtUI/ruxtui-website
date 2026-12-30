export const COMPONENT_CATEGORIES = [
  { id: 'forms', label: 'Forms' },
  { id: 'overlays', label: 'Overlays' },
  { id: 'display', label: 'Display' },
  { id: 'navigation', label: 'Navigation' },
  { id: 'feedback', label: 'Feedback' },
  { id: 'desktop', label: 'Desktop' },
] as const;

export type ComponentCategory = (typeof COMPONENT_CATEGORIES)[number]['id'];
