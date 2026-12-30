// @vitest-environment jsdom
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { renderToStaticMarkup } from 'react-dom/server';
import { afterEach, expect, test, vi } from 'vitest';

import CreatePage from '@/app/(home)/create/page';
import { CodeDialog } from '@/components/code-dialog';
import { CopyButton } from '@/components/copy-button';
import { RustLines } from '@/components/rust-lines';
import { ThemeBuilder } from '@/components/theme-builder';
import theme from '@/generated/theme.json';
import { getApi } from '@/lib/core';
import {
  BASES,
  COLORS,
  contrast,
  DEFAULTS,
  FONTS,
  MAX_RADIUS,
  shuffle,
  STYLES,
  themeCode,
  themeColors,
  type BaseName,
  type Choices,
  type ColorName,
  type StyleName,
} from '@/lib/theme-builder';

vi.mock('next-themes', () => ({
  useTheme: () => ({ resolvedTheme: 'light', systemTheme: 'light', setTheme: () => {} }),
}));
vi.mock('@/lib/theme-fonts', () => ({ THEME_FONTS: { Lora: 'Loaded' } }));

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  vi.useRealTimers();
});

const MODES = ['light', 'dark'] as const;
const keys = <Name extends string>(options: Record<Name, unknown>) =>
  Object.keys(options) as Name[];
const text = (name: string) => screen.getByLabelText(name).textContent;
const press = (name: string) => fireEvent.click(screen.getByRole('button', { name }));

test('starts from the theme of the library', () => {
  for (const mode of MODES) {
    const library: Record<string, string> = theme[mode];
    for (const [name, hex] of Object.entries(themeColors(DEFAULTS, mode))) {
      expect(`#${hex.toLowerCase()}`, `${mode} ${name}`).toBe(library[name]);
    }
    expect(themeCode(DEFAULTS, mode)).toBe(`use ruxtui::Theme;\n\nTheme::${mode}().apply(cx);`);
  }
});

test('writes only what changes, with fields that the library has', () => {
  const fields = getApi('ThemeColors').members.map(({ name }) => name);
  for (const style of keys(STYLES)) {
    const colors = themeColors({ ...DEFAULTS, style, base: 'Tide', color: 'Teal' }, 'light');
    keys(colors).forEach((name) => expect(fields).toContain(name));
  }
  expect(
    themeCode({ ...DEFAULTS, color: { hex: '1D4ED8' }, radius: 6, font: 'Inter' }, 'light'),
  ).toBe(
    [
      'use gpui::{px, rgb};',
      'use ruxtui::Theme;',
      '',
      'cx.text_system()',
      '    .add_fonts(vec![',
      '        include_bytes!("../assets/fonts/Inter-Regular.ttf").into(),',
      '        include_bytes!("../assets/fonts/Inter-Medium.ttf").into(),',
      '        include_bytes!("../assets/fonts/Inter-SemiBold.ttf").into(),',
      '    ])',
      '    .expect("failed to add the fonts");',
      '',
      'let mut theme = Theme::light();',
      'theme.font_family = "Inter".into();',
      'theme.radius = px(6.);',
      'theme.colors.primary = rgb(0x1D4ED8).into();',
      'theme.colors.primary_foreground = rgb(0xFFFFFF).into();',
      'theme.colors.ring = rgb(0x1D4ED8).into();',
      'theme.apply(cx);',
    ].join('\n'),
  );
});

test('uses the font of the system without files', () => {
  expect(themeCode({ ...DEFAULTS, font: 'System' }, 'dark')).toBe(
    [
      'use ruxtui::Theme;',
      '',
      'let mut theme = Theme::dark();',
      'theme.font_family = ".SystemUIFont".into();',
      'theme.apply(cx);',
    ].join('\n'),
  );
});

test('imports only what the code uses', () => {
  expect(themeCode({ ...DEFAULTS, radius: 6 }, 'light')).toContain('use gpui::px;\n');
  expect(themeCode({ ...DEFAULTS, color: 'Teal' }, 'light')).toContain('use gpui::rgb;\n');
});

test('keeps fields and selections visible in every style', () => {
  for (const mode of MODES) {
    for (const style of keys<StyleName>(STYLES)) {
      const { background, card, input, muted } = themeColors({ ...DEFAULTS, style }, mode);
      expect(input, `${mode} ${style}`).not.toBe(card);
      expect([background, card], `${mode} ${style}`).not.toContain(muted);
    }
  }
});

test('gives every style and base its own look', () => {
  for (const mode of MODES) {
    const looks = (options: Choices[]) =>
      new Set(
        options.map((choices) => JSON.stringify([choices.radius, themeColors(choices, mode)])),
      );
    const styles = keys(STYLES).map((style) => ({
      ...DEFAULTS,
      style,
      radius: STYLES[style].radius,
    }));
    expect(looks(styles).size).toBe(styles.length);
    const bases = keys(BASES).map((base) => ({ ...DEFAULTS, base }));
    expect(looks(bases).size).toBe(bases.length);
  }
});

test('keeps text readable in every combination', () => {
  expect(contrast('000000', 'FFFFFF')).toBeCloseTo(21);
  const colors: (ColorName | null)[] = [null, ...keys(COLORS)];
  for (const mode of MODES) {
    for (const style of keys<StyleName>(STYLES)) {
      for (const base of keys<BaseName>(BASES)) {
        for (const color of colors) {
          const set = themeColors({ ...DEFAULTS, style, base, color }, mode);
          const name = [mode, style, base, color].join(' ');
          const pairs = [
            [set.primary, set.primary_foreground],
            [set.background, set.foreground],
            [set.card, set.muted_foreground],
            [set.background, set.muted_foreground],
          ];
          for (const [back, front] of pairs) {
            expect(contrast(back, front), name).toBeGreaterThanOrEqual(4.5);
          }
        }
      }
    }
  }
});

test('shuffles among the options', () => {
  expect(shuffle(() => 0)).toEqual({ ...DEFAULTS });
  const last = shuffle(() => 0.999);
  expect(last.font).toBe(FONTS.at(-1));
  expect(last.radius).toBe(STYLES[last.style].radius);
  expect(last.radius).toBeLessThanOrEqual(MAX_RADIUS);
});

test('applies each choice to the drawings and to the code', () => {
  render(
    <ThemeBuilder fonts={{ Lora: 'Loaded' }}>
      <p>Drawings</p>
    </ThemeBuilder>,
  );
  const code = () => text('Rust code of the theme');
  const board = screen.getByText('Drawings').parentElement!;

  expect(code()).toContain('theme.colors.primary = rgb(0xF15322)');

  press('Anvil');
  expect(board.style.getPropertyValue('--s-radius')).toBe('0px');
  press('Sand');
  press('Blue');
  expect(board.style.getPropertyValue('--s-primary')).toBe(`#${COLORS.Blue.light}`);
  fireEvent.change(screen.getByLabelText('Radius'), { target: { value: '7' } });
  expect(code()).toContain('theme.radius = px(7.);');
  expect(screen.getByText('Comes with RuxtUI.')).toBeDefined();
  const pickFont = (value: string) =>
    fireEvent.change(screen.getByLabelText('Font'), { target: { value } });
  pickFont('System');
  expect(screen.getByText(/The font of each system/)).toBeDefined();
  pickFont('Lora');
  expect(board.style.fontFamily).toBe('Loaded');
  expect(screen.getByText(/Your app carries its files/)).toBeDefined();
  fireEvent.change(screen.getByLabelText('Any other color'), { target: { value: '#ffee00' } });
  expect(code()).toContain('theme.colors.primary = rgb(0xFFEE00)');
  expect(screen.getByText(/too low/)).toBeDefined();

  press('Dark');
  expect(code()).toContain('Theme::dark()');
  press('Shuffle');
  press('Reset');
  expect(code()).toContain('Theme::light().apply(cx);');
});

test('opens the code over the page and closes it', () => {
  const showModal = vi.fn(function (this: HTMLDialogElement) {
    this.open = true;
  });
  const close = vi.fn(function (this: HTMLDialogElement) {
    this.open = false;
  });
  Object.assign(HTMLDialogElement.prototype, { showModal, close });
  render(<CodeDialog code="Theme::dark().apply(cx);" font="Open Sans" />);
  expect(screen.queryByRole('dialog')).toBeNull();

  press('Get code');
  const dialog = screen.getByRole('dialog', { name: 'Your theme in Rust' });
  expect(dialog.textContent).toContain('Theme::dark().apply(cx);');
  expect(document.activeElement).toBe(screen.getByRole('button', { name: 'Copy code' }));
  expect(dialog.textContent).toContain('OpenSans-Regular.ttf, OpenSans-Medium.ttf');
  expect(screen.getByRole('link', { name: 'Open Sans' }).getAttribute('href')).toBe(
    'https://fonts.google.com/specimen/Open+Sans',
  );
  fireEvent.click(screen.getByLabelText('Rust code of the theme'));
  expect(close).not.toHaveBeenCalled();
  for (const name of ['Close', 'Close the code']) {
    press(name);
    expect(screen.queryByRole('dialog')).toBeNull();
    press('Get code');
  }

  fireEvent.click(dialog);
  expect(screen.queryByRole('dialog')).toBeNull();
});

test('draws the components on the page and keeps them out of the way of assistive tools', () => {
  const html = renderToStaticMarkup(<CreatePage />);
  expect(html.match(/<h1/g)).toHaveLength(1);
  const drawings = html.slice(html.indexOf('Builds this week') - 2000);
  expect(html).toContain('Builds this week');
  expect(drawings).toContain('aria-hidden="true"');
  expect(html).not.toContain('\u2014');
});

test('says when the browser blocks the copy', async () => {
  vi.useFakeTimers();
  const writeText = vi.fn().mockResolvedValue(undefined);
  vi.stubGlobal('navigator', { clipboard: { writeText } });
  render(<CopyButton text="Theme::dark()" />);
  const button = screen.getByRole('button');
  await act(async () => void fireEvent.click(button));
  expect(writeText).toHaveBeenCalledWith('Theme::dark()');
  expect(button.textContent).toBe('Copied');
  act(() => void vi.runAllTimers());
  expect(button.textContent).toBe('Copy');
  writeText.mockRejectedValue(new Error('denied'));
  await act(async () => void fireEvent.click(button));
  expect(button.textContent).toBe('Copy blocked');
});

test('colors the code without changing it', () => {
  const code = themeCode({ ...DEFAULTS, font: 'Inter', radius: 4 }, 'light');
  const { container } = render(<RustLines code={code} />);
  expect(container.textContent).toBe(code);
  expect([...container.querySelectorAll('span')].map((span) => span.textContent)).toContain(
    '"Inter"',
  );
});
