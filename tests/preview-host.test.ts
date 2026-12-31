// @vitest-environment jsdom
import { afterEach, beforeEach, expect, test, vi } from 'vitest';

import { guardFocus, hasGraphics, initialize, start } from '../public/preview/host.mjs';

const originalFocus = HTMLElement.prototype.focus;
let sent: string[];

beforeEach(() => {
  sent = [];
  vi.spyOn(window.parent, 'postMessage').mockImplementation(((message: { type: string }) =>
    sent.push(message.type)) as typeof window.postMessage);
  vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue({} as never);
  history.replaceState(null, '', '/preview/index.html?example=button/sizes&theme=dark&v=abc');
});

afterEach(() => {
  vi.restoreAllMocks();
  HTMLElement.prototype.focus = originalFocus;
});

const receive = (data: object, origin = location.origin) =>
  window.dispatchEvent(new MessageEvent('message', { data, origin, source: window.parent }));

test('runs the example of the query and follows the theme', async () => {
  const showcase = { run: vi.fn(), set_dark: vi.fn() };
  const load = vi.fn().mockResolvedValue(showcase);
  await start(window, load);
  expect(load).toHaveBeenCalledWith('abc');
  expect(showcase.run).toHaveBeenCalledWith('button/sizes', true);
  expect(document.documentElement.classList).toContain('dark');
  expect(sent).toEqual(['ready']);

  receive({ type: 'theme', dark: false }, 'https://other.example');
  receive({ type: 'other' });
  expect(showcase.set_dark).not.toHaveBeenCalled();
  receive({ type: 'theme', dark: false });
  expect(showcase.set_dark).toHaveBeenCalledWith(false);
  expect(document.documentElement.classList).not.toContain('dark');
});

test('reports a failure and missing graphics', async () => {
  vi.spyOn(console, 'error').mockImplementation(() => {});
  await start(window, vi.fn().mockRejectedValue(new Error('unknown example')));
  vi.mocked(HTMLCanvasElement.prototype.getContext).mockReturnValue(null);
  await start(window, vi.fn());
  expect(sent).toEqual(['failed', 'unsupported']);
});

test('prefers WebGPU and survives a rejected adapter', async () => {
  const view = (requestAdapter: () => Promise<unknown>) =>
    ({ navigator: { gpu: { requestAdapter } }, document }) as never;
  expect(await hasGraphics(view(async () => ({})))).toBe(true);
  vi.mocked(HTMLCanvasElement.prototype.getContext).mockReturnValue(null);
  expect(await hasGraphics(view(() => Promise.reject(new Error())))).toBe(false);
});

test('keeps wheel events from GPUI and leaves on a double Escape', async () => {
  await start(window, vi.fn().mockResolvedValue({ run() {}, set_dark() {} }));
  const wheel = vi.fn();
  document.body.addEventListener('wheel', wheel);
  document.body.dispatchEvent(new WheelEvent('wheel', { bubbles: true }));
  expect(wheel).not.toHaveBeenCalled();

  const press = (key: string, repeat = false) =>
    document.body.dispatchEvent(new KeyboardEvent('keydown', { key, repeat, bubbles: true }));
  press('Escape');
  press('Escape', true);
  press('a');
  expect(sent).not.toContain('leave');
  press('Escape');
  expect(sent).toContain('leave');
});

test('holds focus back until the reader enters the preview', () => {
  const field = document.body.appendChild(document.createElement('input'));
  const enter = guardFocus(window);
  field.focus();
  expect(document.activeElement).not.toBe(field);
  enter();
  expect(document.activeElement).toBe(field);
  field.blur();
  field.focus();
  expect(document.activeElement).toBe(field);
});

test('downloads the module again without the cache when the first try fails', async () => {
  const load = vi.fn().mockRejectedValueOnce(new TypeError('aborted')).mockResolvedValue(null);
  await initialize({ default: load }, 'https://ruxtui.com/module.wasm');
  expect(load).toHaveBeenCalledTimes(2);
  expect(load.mock.calls[1][0].module_or_path.cache).toBe('no-store');

  load.mockReset().mockRejectedValue(new TypeError('offline'));
  await expect(initialize({ default: load }, 'https://ruxtui.com/module.wasm')).rejects.toThrow(
    'offline',
  );
});
