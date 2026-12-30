'use client';

import { ChevronDown, Shuffle } from 'lucide-react';
import { useState, type CSSProperties, type ReactNode } from 'react';

import { CodeDialog } from './code-dialog';
import samples from './samples/samples.module.css';
import { Segmented } from './segmented';
import {
  BASES,
  COLORS,
  contrast,
  DEFAULTS,
  FONT_GROUPS,
  MAX_RADIUS,
  shuffle,
  STYLES,
  themeCode,
  themeColors,
  type BaseName,
  type Choices,
  type ColorName,
  type FontName,
  type Mode,
  type StyleName,
} from '@/lib/theme-builder';
import { useSiteTheme } from '@/lib/use-site-theme';

const MODES = [
  { id: 'light', label: 'Light' },
  { id: 'dark', label: 'Dark' },
] as const;

const RING = 'focus-visible:ring-2 focus-visible:ring-fd-ring focus-visible:outline-none';
const CONTROL = `rounded-lg border transition-colors hover:bg-fd-muted motion-reduce:transition-none ${RING}`;
const OPTION = `flex h-8.5 items-center gap-2 px-2 text-[0.8125rem] font-medium aria-pressed:border-fd-foreground aria-pressed:inset-ring aria-pressed:inset-ring-fd-foreground pointer-coarse:h-11 ${CONTROL}`;
const HINT = 'text-xs leading-4.5 text-fd-muted-foreground';
const DOT = 'shrink-0 rounded-full inset-ring inset-ring-[#7f7f7f]/35';

const entries = <Name extends string, Value>(options: Record<Name, Value>) =>
  Object.entries(options) as [Name, Value][];

function Part({ title, value, children }: { title: string; value?: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-2.5 border-t px-4 py-3.5">
      <p className="flex justify-between text-[0.8125rem] font-medium">
        {title}
        {value && (
          <span aria-live="polite" className="font-normal text-fd-muted-foreground">
            {value}
          </span>
        )}
      </p>
      {children}
    </div>
  );
}

function StyleIcon({ radius, line = 0, lines, window, card }: (typeof STYLES)[StyleName]) {
  const filled = lines === 'none';
  return (
    <span
      aria-hidden
      className={`size-3.5 shrink-0 ${lines === 'primary' ? 'border-[#f15322]' : 'border-current'} ${window === 'tinted' || card ? 'bg-current/25' : ''}`}
      style={{
        borderRadius: radius * 0.4,
        borderWidth: filled ? 0 : 1 + line,
        opacity: filled || lines ? undefined : 0.55 + line * 0.45,
      }}
    />
  );
}

function Contrast({ name, ratio, minimum }: { name: string; ratio: number; minimum: number }) {
  const enough = ratio >= minimum;
  return (
    <div className="flex justify-between gap-3">
      <dt className="text-fd-muted-foreground">{name}</dt>
      <dd
        className={`font-medium tabular-nums ${enough ? '' : 'text-[#d4000a] dark:text-[#ff6467]'}`}
      >
        {/* Rounded down, so that a ratio below the minimum never looks like it. */}
        {(Math.floor(ratio * 10) / 10).toFixed(1)}:1, {enough ? 'good' : 'too low'}
      </dd>
    </div>
  );
}

function sampleVariables(
  colors: Record<string, string>,
  radius: number,
  fontFamily: string | undefined,
): CSSProperties {
  const variables = {
    '--s-window': colors.background,
    '--s-text': colors.foreground,
    '--s-card': colors.card,
    '--s-primary': colors.primary,
    '--s-on-primary': colors.primary_foreground,
    '--s-muted': colors.muted,
    '--s-muted-text': colors.muted_foreground,
    '--s-ring': colors.ring,
    '--s-border': colors.border,
    '--s-input': colors.input,
  };
  return {
    ...Object.fromEntries(
      Object.entries(variables)
        .filter(([, hex]) => hex)
        .map(([name, hex]) => [name, `#${hex}`]),
    ),
    '--s-radius': `${radius}px`,
    fontFamily,
  } as CSSProperties;
}

function fontHint(font: FontName): string {
  if (font === 'Geist') return 'Comes with RuxtUI.';
  if (font === 'System') return 'The font of each system, such as Segoe UI on Windows.';
  return 'Your app carries its files. The code shows how.';
}

interface ThemeBuilderProps {
  /** CSS family of each font that the site has to load for the drawings. */
  fonts: Partial<Record<FontName, string>>;
  children: ReactNode;
}

/** Picks a theme over drawings of the components and writes the Rust code for it. */
export function ThemeBuilder({ fonts, children }: ThemeBuilderProps) {
  const { current } = useSiteTheme();
  const [picked, setPicked] = useState<Mode>();
  const [choices, setChoices] = useState<Choices>({ ...DEFAULTS, color: 'Orange' });

  const mode = picked ?? current ?? 'light';
  const { style, base, color, radius, font } = choices;
  const colors = themeColors(choices, mode);
  const code = themeCode(choices, mode);
  const change = (part: Partial<Choices>) => setChoices({ ...choices, ...part });
  const custom = color !== null && typeof color === 'object';
  const swatches: [ColorName | null, string][] = [
    [null, themeColors({ ...choices, color: null }, mode).primary],
    ...entries(COLORS).map(([name, value]): [ColorName, string] => [name, value[mode]]),
  ];

  return (
    <div className="page-gutter grid flex-1 items-start gap-5 pt-5 pb-6 min-[56.25rem]:grid-cols-[17.5rem_minmax(0,1fr)]">
      <aside
        aria-label="Theme"
        className="rounded-[14px] border bg-fd-background min-[56.25rem]:sticky min-[56.25rem]:top-19 min-[56.25rem]:max-h-[calc(100dvh-6rem)] min-[56.25rem]:overflow-y-auto"
      >
        <div className="flex flex-col px-4 py-3.5">
          <h1 className="text-lg leading-6 font-semibold tracking-tight">Create your theme</h1>
          <p className="mt-1 mb-2.5 text-[0.8125rem] leading-5 text-fd-muted-foreground">
            Change it here, then take the Rust code.
          </p>
          <Segmented
            label="Mode"
            options={MODES}
            value={mode}
            onChange={setPicked}
            className="w-full!"
          />
        </div>

        <Part title="Style">
          <div role="group" aria-label="Style" className="grid grid-cols-3 gap-1.5">
            {entries(STYLES).map(([name, value]) => (
              <button
                key={name}
                type="button"
                aria-pressed={style === name}
                onClick={() => change({ style: name as StyleName, radius: value.radius })}
                className={OPTION}
              >
                <StyleIcon {...value} />
                {name}
              </button>
            ))}
          </div>
          <p aria-live="polite" className={HINT}>
            {STYLES[style].about}
          </p>
        </Part>

        <Part title="Base color">
          <div role="group" aria-label="Base color" className="grid grid-cols-3 gap-1.5">
            {entries(BASES).map(([name, value]) => (
              <button
                key={name}
                type="button"
                aria-pressed={base === name}
                onClick={() => change({ base: name as BaseName })}
                className={OPTION}
              >
                <span
                  aria-hidden
                  className={`size-3.5 ${DOT}`}
                  style={{ background: `#${value[4]}` }}
                />
                {name}
              </button>
            ))}
          </div>
        </Part>

        <Part
          title="Primary color"
          value={color === null ? 'Same as base' : custom ? `#${color.hex}` : color}
        >
          <div
            role="group"
            aria-label="Primary color"
            className="-mx-1 grid grid-cols-[repeat(auto-fill,minmax(1.875rem,1fr))] gap-1 pointer-coarse:grid-cols-[repeat(auto-fill,minmax(2.75rem,1fr))]"
          >
            {swatches.map(([name, hex]) => (
              <button
                key={name ?? 'base'}
                type="button"
                aria-label={name ?? 'Same as the base color'}
                title={name ?? 'Same as the base color'}
                aria-pressed={color === name}
                onClick={() => change({ color: name })}
                className={`group grid h-8 place-items-center rounded-lg hover:bg-fd-muted pointer-coarse:h-11 ${RING}`}
              >
                <span
                  className={`size-5 group-aria-pressed:ring-2 group-aria-pressed:ring-fd-foreground group-aria-pressed:ring-offset-2 group-aria-pressed:ring-offset-fd-background ${DOT}`}
                  style={{ background: `#${hex}` }}
                />
              </button>
            ))}
          </div>
          <label className="flex cursor-pointer items-center gap-2.5 text-[0.8125rem] text-fd-muted-foreground">
            <input
              type="color"
              value={`#${colors.primary.toLowerCase()}`}
              onChange={(event) =>
                change({ color: { hex: event.target.value.slice(1).toUpperCase() } })
              }
              className={`h-7.5 w-10 cursor-pointer rounded-lg border bg-transparent p-0.5 pointer-coarse:h-11 ${RING}`}
            />
            Any other color
          </label>
        </Part>

        <Part title="Radius" value={`${radius} px`}>
          <input
            type="range"
            aria-label="Radius"
            min={0}
            max={MAX_RADIUS}
            value={radius}
            onChange={(event) => change({ radius: Number(event.target.value) })}
            className={`h-5 w-full rounded-lg accent-fd-foreground ${RING}`}
          />
        </Part>

        <Part title="Font">
          <div className="relative">
            <select
              aria-label="Font"
              value={font}
              onChange={(event) => change({ font: event.target.value as FontName })}
              className={`h-9 w-full cursor-pointer appearance-none bg-fd-background pr-8 pl-2.5 text-[0.8125rem] font-medium pointer-coarse:h-11 ${CONTROL}`}
            >
              {entries(FONT_GROUPS).map(([group, names]) => (
                <optgroup key={group} label={group}>
                  {names.map((name) => (
                    <option key={name}>{name}</option>
                  ))}
                </optgroup>
              ))}
            </select>
            <ChevronDown
              aria-hidden
              className="pointer-events-none absolute top-1/2 right-2.5 size-4 -translate-y-1/2 text-fd-muted-foreground"
            />
          </div>
          <p aria-live="polite" className={HINT}>
            {fontHint(font)}
          </p>
        </Part>

        <Part title="Contrast">
          <dl className="flex flex-col gap-1 text-[0.8125rem] leading-5">
            <Contrast
              name="Text on primary"
              ratio={contrast(colors.primary, colors.primary_foreground)}
              minimum={4.5}
            />
            <Contrast
              name="Primary on the window"
              ratio={contrast(colors.primary, colors.background)}
              minimum={3}
            />
          </dl>
        </Part>

        <div className="sticky bottom-0 flex flex-col gap-2.5 rounded-b-[14px] border-t bg-fd-background px-4 py-3.5 text-sm font-medium">
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => setChoices(shuffle())}
              className={`flex h-9 items-center justify-center gap-2 pointer-coarse:h-11 ${CONTROL}`}
            >
              <Shuffle aria-hidden className="size-4" />
              Shuffle
            </button>
            <button
              type="button"
              onClick={() => {
                setChoices(DEFAULTS);
                setPicked(undefined);
              }}
              className={`h-9 pointer-coarse:h-11 ${CONTROL}`}
            >
              Reset
            </button>
          </div>
          <CodeDialog code={code} font={font} />
        </div>
      </aside>

      <div
        data-mode={picked ?? current}
        // Until the browser tells the theme, the drawings follow the colors of the site.
        style={current && sampleVariables(colors, radius, fonts[font])}
        className={`min-w-0 rounded-[14px] border border-transparent bg-(--s-muted) p-[clamp(0.75rem,2vw,1.75rem)] data-[mode=dark]:border-(--s-border) data-[mode=dark]:bg-(--s-window) ${samples.theme}`}
      >
        {children}
      </div>
    </div>
  );
}
