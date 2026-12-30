// @vitest-environment jsdom
import { fireEvent, render, screen } from '@testing-library/react';
import { expect, test } from 'vitest';

import { PreviewTabs } from '@/components/preview-tabs';

test('shows an example running or as code, and keeps both on the page', () => {
  render(<PreviewTabs title="Sizes" preview={<p>Running</p>} code={<p>Source</p>} />);
  const preview = screen.getByRole('button', { name: 'Preview' });
  const code = screen.getByRole('button', { name: 'Code' });
  const source = screen.getByText('Source').parentElement!;
  expect(screen.getByRole('group', { name: 'Sizes: preview or code' })).toBeDefined();
  expect(preview.getAttribute('aria-pressed')).toBe('true');
  expect(source.hidden).toBe(true);

  fireEvent.click(code);
  expect(code.getAttribute('aria-pressed')).toBe('true');
  expect(preview.getAttribute('aria-pressed')).toBe('false');
  expect(source.hidden).toBe(false);
  expect(screen.getByText('Running').parentElement!.className).toContain('invisible');
});
