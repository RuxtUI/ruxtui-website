// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, expect, test, vi } from 'vitest';

import { ScreenExample } from '@/components/screen-example';
import { ShowcasePanel } from '@/components/showcase-panel';

vi.mock('next-themes', () => ({ useTheme: () => ({ resolvedTheme: 'light' }) }));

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
});

test('switches a screen to its code', () => {
  render(
    <ScreenExample
      id="files"
      title="Files"
      description="A list"
      wide
      preview={<p>Running</p>}
      code={<p>Source</p>}
    >
      <p>Built with</p>
    </ScreenExample>,
  );
  expect(screen.queryByRole('region', { name: 'Files' })).not.toBeNull();
  const source = () => screen.getByText('Source').closest('[hidden]');
  expect(source()).not.toBeNull();
  fireEvent.click(screen.getByRole('button', { name: 'Code' }));
  expect(source()).toBeNull();
});

test('keeps the chosen view when the component changes', () => {
  render(
    <ShowcasePanel
      items={[
        { id: 'button/loading', label: 'Button', url: '/button', code: <p>Button code</p> },
        { id: 'card/composition', label: 'Card', url: '/card', code: <p>Card code</p> },
      ]}
    />,
  );
  fireEvent.click(screen.getByRole('button', { name: 'Code' }));
  fireEvent.click(screen.getByRole('button', { name: 'Card' }));
  expect(screen.getByText('Card code').closest('[hidden]')).toBeNull();
  expect(screen.queryByText('Button code')).toBeNull();
  expect(screen.getByRole('link', { name: 'Card documentation' }).getAttribute('href')).toBe(
    '/card',
  );
});
