// @vitest-environment jsdom
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, expect, test, vi } from 'vitest';

import { Preview } from '@/components/preview';

let theme = 'light';
let desktop = true;
let intersect: (isIntersecting: boolean) => void;
vi.mock('next-themes', () => ({ useTheme: () => ({ resolvedTheme: theme }) }));

beforeEach(() => {
  theme = 'light';
  desktop = true;
  vi.stubGlobal('matchMedia', () => ({ matches: desktop }));
  vi.stubGlobal(
    'IntersectionObserver',
    class {
      constructor(callback: (entries: { isIntersecting: boolean }[]) => void) {
        intersect = (isIntersecting) => act(() => callback([{ isIntersecting }]));
      }
      observe() {}
      disconnect() {}
    },
  );
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

const frame = () => screen.queryByTitle<HTMLIFrameElement>('Sizes');
const send = (type: string, origin = location.origin) =>
  act(() => {
    const source = frame()!.contentWindow;
    window.dispatchEvent(new MessageEvent('message', { data: { type }, origin, source }));
  });

test('only mounts near the screen, with the current theme', () => {
  theme = 'dark';
  render(<Preview example="button/sizes" title="Sizes" />);
  expect(frame()).toBeNull();
  intersect(true);
  const url = new URL(frame()!.src);
  expect(url.pathname).toBe('/preview/index.html');
  expect(url.searchParams.get('example')).toBe('button/sizes');
  expect(url.searchParams.get('theme')).toBe('dark');
  intersect(false);
  expect(frame()).toBeNull();
});

test('explains each state', () => {
  render(<Preview example="button/sizes" title="Sizes" />);
  intersect(true);
  expect(screen.getByRole('status').textContent).toBe('Loading preview');
  send('unsupported');
  expect(screen.getByRole('status').textContent).toContain('WebGPU');
  send('failed');
  expect(screen.getByRole('status').textContent).toContain('could not start');
  send('ready', 'https://other.example');
  send('unrelated');
  expect(screen.queryByRole('button')).toBeNull();
  send('ready');
  expect(screen.queryByRole('status')).toBeNull();
});

test('gives the keyboard a way in and out, and passes theme changes on', () => {
  const { rerender } = render(<Preview example="button/sizes" title="Sizes" />);
  intersect(true);
  send('ready');
  const post = vi.spyOn(frame()!.contentWindow!, 'postMessage');
  const enter = screen.getByRole('button', { name: /with the keyboard/ });
  fireEvent.click(enter);
  expect(post).toHaveBeenLastCalledWith({ type: 'enter' }, location.origin);
  send('leave');
  expect(document.activeElement).toBe(enter);

  theme = 'dark';
  rerender(<Preview example="button/sizes" title="Sizes" />);
  expect(post).toHaveBeenLastCalledWith({ type: 'theme', dark: true }, location.origin);
});

test('asks before it loads the module on a small screen', () => {
  desktop = false;
  render(<Preview example="button/sizes" title="Sizes" start="desktop" />);
  intersect(true);
  expect(frame()).toBeNull();
  fireEvent.click(screen.getByRole('button', { name: 'Run live preview of Sizes' }));
  expect(frame()).not.toBeNull();
});

test('asks people who save data, wherever they are', () => {
  vi.stubGlobal('navigator', { connection: { saveData: true } });
  render(<Preview example="button/sizes" title="Sizes" />);
  intersect(true);
  expect(frame()).toBeNull();
  expect(screen.getByRole('button', { name: 'Run live preview of Sizes' })).toBeTruthy();
});

test('waits for the page to load and gives up when it goes away', () => {
  const state = vi.spyOn(document, 'readyState', 'get').mockReturnValue('interactive');
  render(<Preview example="button/sizes" title="Sizes" />);
  intersect(true);
  expect(frame()).toBeNull();
  intersect(false);
  act(() => void window.dispatchEvent(new Event('load')));
  expect(frame()).toBeNull();
  intersect(true);
  act(() => void window.dispatchEvent(new Event('load')));
  expect(frame()).not.toBeNull();
  state.mockRestore();
});

test('holds the place of the components until they run', () => {
  render(<Preview example="overview" title="Sizes" placeholder={<i data-testid="outline" />} />);
  intersect(true);
  expect(screen.getByTestId('outline')).toBeTruthy();
  send('ready');
  expect(screen.queryByTestId('outline')).toBeNull();
});

test('keeps its own theme when it has one', () => {
  render(<Preview example="button/sizes" title="Sizes" theme="dark" />);
  intersect(true);
  expect(new URL(frame()!.src).searchParams.get('theme')).toBe('dark');
});
