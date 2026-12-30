// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, expect, test, vi } from 'vitest';

import { IconList } from '@/components/icon-list';

const writeText = vi.fn();
Object.assign(navigator, { clipboard: { writeText } });

afterEach(() => {
  cleanup();
  writeText.mockReset();
});

async function search(text: string) {
  render(<IconList />);
  await screen.findByRole('button', { name: 'Show more' });
  fireEvent.change(screen.getByRole('searchbox'), { target: { value: text } });
}

test('finds an icon by its Lucide or Rust name and copies it', async () => {
  await search('git branch plus');
  const icon = await screen.findByRole('button', { name: 'Copy IconName::GitBranchPlus' });
  expect(icon.querySelector('path')).not.toBeNull();
  fireEvent.click(icon);
  expect(writeText).toHaveBeenCalledWith('IconName::GitBranchPlus');
  expect((await screen.findByText('Copied IconName::GitBranchPlus')).role).toBe('status');

  fireEvent.change(screen.getByRole('searchbox'), { target: { value: 'GitBranchPlus' } });
  expect(await screen.findByRole('button', { name: /GitBranchPlus/ })).toBeDefined();
});

test('gives the name when the browser blocks the clipboard', async () => {
  writeText.mockRejectedValue(new Error('denied'));
  await search('git-branch-plus');
  fireEvent.click(await screen.findByRole('button', { name: /GitBranchPlus/ }));
  expect(await screen.findByText(/blocked the copy.*GitBranchPlus/)).toBeDefined();
});

test('shows the icons in parts and says when there are none', async () => {
  render(<IconList />);
  const more = await screen.findByRole('button', { name: 'Show more' });
  const before = screen.getAllByRole('listitem').length;
  fireEvent.click(more);
  expect(screen.getAllByRole('listitem').length).toBe(before * 2);
  fireEvent.change(screen.getByRole('searchbox'), { target: { value: 'no such icon' } });
  expect(await screen.findByText('0 icons')).toBeDefined();
});
