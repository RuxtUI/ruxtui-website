// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { renderToStaticMarkup } from 'react-dom/server';
import { afterEach, expect, test, vi } from 'vitest';

import { ThemeSwitch } from '@/components/theme-switch';

const setTheme = vi.fn();
let resolvedTheme = 'light';
vi.mock('next-themes', () => ({
  useTheme: () => ({ resolvedTheme, systemTheme: 'light', setTheme }),
}));

afterEach(() => {
  cleanup();
  Reflect.deleteProperty(document, 'startViewTransition');
  resolvedTheme = 'light';
});

test('keeps a choice only while it differs from the system', () => {
  const { unmount } = render(<ThemeSwitch />);
  fireEvent.click(screen.getByRole('button', { name: 'Switch to dark theme' }));
  expect(setTheme).toHaveBeenLastCalledWith('dark');
  unmount();

  resolvedTheme = 'dark';
  Object.assign(document, { startViewTransition: (update: () => void) => update() });
  render(<ThemeSwitch />);
  fireEvent.click(screen.getByRole('button', { name: 'Switch to light theme' }));
  expect(setTheme).toHaveBeenLastCalledWith('system');
});

test('names no theme before the browser knows it', () => {
  expect(renderToStaticMarkup(<ThemeSwitch />)).toContain('aria-label="Switch theme"');
});
