// @vitest-environment jsdom
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, expect, test, vi } from 'vitest';

import { ComponentFilter } from '@/components/component-filter';
import { CopyCommand } from '@/components/copy-command';
import { activeLink, SiteLinks } from '@/components/site-links';
import { ThemeDemo } from '@/components/theme-demo';

vi.mock('next-themes', () => ({ useTheme: () => ({ resolvedTheme: 'light' }) }));
vi.mock('next/navigation', () => ({ usePathname: () => '/docs/components/button' }));

beforeEach(() => {
  vi.stubGlobal(
    'IntersectionObserver',
    class {
      observe() {}
      disconnect() {}
    },
  );
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  vi.useRealTimers();
});

test('copies the command, and says so when the browser refuses', async () => {
  vi.useFakeTimers();
  const writeText = vi.fn().mockResolvedValue(undefined);
  vi.stubGlobal('navigator', { clipboard: { writeText } });
  render(<CopyCommand command="cargo add ruxtui" />);
  const press = () =>
    act(async () => {
      fireEvent.click(screen.getByRole('button', { name: 'Copy cargo add ruxtui' }));
    });

  await press();
  expect(writeText).toHaveBeenCalledWith('cargo add ruxtui');
  expect(screen.getByRole('status').textContent).toBe('Copied');
  act(() => void vi.runAllTimers());
  expect(screen.getByRole('status').textContent).toBe('');

  writeText.mockRejectedValue(new Error('denied'));
  await press();
  expect(screen.getByRole('status').textContent).toContain('blocked');
});

test('changes the theme of the demo', () => {
  render(<ThemeDemo />);
  const light = screen.getByRole('button', { name: 'Light' });
  expect(light.getAttribute('aria-pressed')).toBe('false');
  fireEvent.click(light);
  expect(light.getAttribute('aria-pressed')).toBe('true');
  expect(screen.getByRole('button', { name: 'Dark' }).getAttribute('aria-pressed')).toBe('false');
});

test('marks only the closest link of the header', () => {
  render(<SiteLinks />);
  expect(screen.getByRole('link', { current: true }).textContent).toBe('Components');
  expect(activeLink('/docs/installation')).toBe('/docs');
  expect(activeLink('/')).toBeUndefined();
});

const renderFilter = () =>
  render(
    <ComponentFilter
      items={[
        {
          slug: 'button',
          category: 'forms',
          text: 'Button starts an action',
          card: <li>Button</li>,
        },
        {
          slug: 'dialog',
          category: 'overlays',
          text: 'Dialog asks for input',
          card: <li>Dialog</li>,
        },
      ]}
    />,
  );

test('filters components by category', () => {
  renderFilter();
  expect(screen.getAllByRole('listitem')).toHaveLength(2);
  const overlays = screen.getByRole('button', { name: /Overlays/ });
  fireEvent.click(overlays);
  expect(overlays.getAttribute('aria-pressed')).toBe('true');
  expect(screen.getAllByRole('listitem').map((item) => item.textContent)).toEqual(['Dialog']);
  fireEvent.click(screen.getByRole('button', { name: /All/ }));
  expect(screen.getAllByRole('listitem')).toHaveLength(2);
});

test('searches components, and offers a way out when nothing matches', () => {
  renderFilter();
  const search = screen.getByRole('searchbox', { name: 'Search components' });
  fireEvent.change(search, { target: { value: ' ASKS ' } });
  expect(screen.getAllByRole('listitem').map((item) => item.textContent)).toEqual(['Dialog']);
  expect(screen.getByRole('status').textContent).toBe('1 of 2 components');

  fireEvent.click(screen.getByRole('button', { name: /Forms/ }));
  expect(screen.queryAllByRole('listitem')).toHaveLength(0);
  fireEvent.click(screen.getByRole('button', { name: 'Clear search' }));
  expect(screen.getAllByRole('listitem')).toHaveLength(2);
  expect((search as HTMLInputElement).value).toBe('');
});
