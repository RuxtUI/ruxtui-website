import theme from '@/generated/theme.json';

export type Mode = 'light' | 'dark';

/** Colors as six hexadecimal digits, the way that Rust code writes them. */
type Hex = string;

interface Surfaces {
  window: Hex;
  card: Hex;
  text: Hex;
  muted: Hex;
  mutedText: Hex;
  ring: Hex;
  primary: Hex;
  onPrimary: Hex;
  /** Without it, the lines keep the see-through color of the built-in theme. */
  border?: Hex;
  /** Lines of the controls, where they differ from the others. */
  input?: Hex;
}

/** Grays with a hint of a color, from the lightest to the darkest. Iron is the one of the library. */
export const BASES = {
  Iron: ['FAFAFA', 'F5F5F5', 'E5E5E5', 'A1A1A1', '737373', '262626', '171717', '0A0A0A'],
  Sand: ['FAFAF9', 'F5F5F4', 'E7E5E4', 'A6A09B', '79716B', '292524', '1C1917', '0C0A09'],
  Steel: ['FAFAFA', 'F4F4F5', 'E4E4E7', '9F9FA9', '71717B', '27272A', '18181B', '09090B'],
  Tide: ['F8FAFC', 'F1F5F9', 'E2E8F0', '90A1B9', '62748E', '1D293D', '0F172B', '020618'],
  Storm: ['F9FAFB', 'F3F4F6', 'E5E7EB', '99A1AF', '6A7282', '1E2939', '101828', '030712'],
  Frost: ['F9FBFB', 'F1F3F3', 'E3E7E8', '9CA8AB', '67787C', '22292B', '161B1D', '090B0C'],
  Dusk: ['FAFAFC', 'F3F3F9', 'E5E5F0', '9E9FB9', '6D6D8B', '26253A', '171628', '080814'],
  Plum: ['FAFAFA', 'F3F1F3', 'E7E4E7', 'A89EA9', '79697B', '2A212C', '1D161E', '0C090C'],
  Ember: ['FCF9F9', 'F8F2F1', 'EEE3E3', 'B39B9A', '836967', '352221', '231413', '100606'],
  Clay: ['FBFAF9', 'F3F1F1', 'E8E4E3', 'ABA09C', '7C6D67', '2B2422', '1D1816', '0C0A09'],
  Moss: ['FBFBF9', 'F4F4F0', 'E8E8E3', 'ABAB9C', '75755F', '2B2B22', '1D1D16', '0C0C09'],
  Pine: ['F9FBFA', 'F0F5F2', 'E0E9E4', '92A79D', '5E776B', '1A2C24', '0C1C15', '030C07'],
} satisfies Record<string, [Hex, Hex, Hex, Hex, Hex, Hex, Hex, Hex]>;

const same = (hex: Hex) => ({ light: hex, dark: hex });

/** Primary colors, beside the one of the base. */
export const COLORS = {
  Orange: same('F15322'),
  Red: { light: 'DC2626', dark: 'EF4444' },
  Amber: same('F59E0B'),
  Yellow: same('FACC15'),
  Lime: same('84CC16'),
  Green: same('22C55E'),
  Emerald: same('10B981'),
  Teal: same('14B8A6'),
  Cyan: same('06B6D4'),
  Sky: same('0EA5E9'),
  Blue: { light: '2563EB', dark: '3B82F6' },
  Indigo: { light: '4F46E5', dark: '7075F7' },
  Violet: { light: '7C3AED', dark: '8B5CF6' },
  Purple: { light: '9333EA', dark: 'A855F7' },
  Fuchsia: { light: 'C026D3', dark: 'D946EF' },
  Pink: { light: 'DB2777', dark: 'EC4899' },
  Rose: { light: 'E11D48', dark: 'F43F5E' },
};

interface Style {
  radius: number;
  about: string;
  /** How much of the text color goes into the borders. Without it, they stay as they are. */
  line?: number;
  /** `none` hides the borders of cards, `primary` mixes them with the primary color. */
  lines?: 'none' | 'primary';
  window?: 'tinted' | 'pure';
  card?: 'filled';
}

const styles = <Name extends string>(options: Record<Name, Style>) => options;

export const STYLES = styles({
  Reef: { radius: 10, about: 'Soft lines and round corners' },
  Shell: { radius: 16, about: 'Buttons and fields like pills' },
  Drift: {
    radius: 12,
    window: 'tinted',
    lines: 'none',
    about: 'Tinted window, cards with no lines',
  },
  Dune: { radius: 14, window: 'tinted', line: 0.14, about: 'Tinted window, cards with fine lines' },
  Pebble: { radius: 12, card: 'filled', lines: 'none', about: 'Cards filled with a soft gray' },
  Fog: { radius: 8, line: 0.06, about: 'Lines that you barely see' },
  Rivet: { radius: 4, line: 0.28, about: 'Small corners and clear lines' },
  Anvil: { radius: 0, line: 0.5, about: 'Square, with strong lines' },
  Paper: { radius: 0, line: 0.12, about: 'Square, with fine lines' },
  Ink: { radius: 6, line: 1, about: 'Outlines in the text color' },
  Coal: { radius: 8, window: 'pure', line: 0.2, about: 'Pure black and white' },
  Coral: { radius: 12, lines: 'primary', about: 'Lines in the primary color' },
});

export const FONT_GROUPS = {
  'No files to add': ['Geist', 'System'],
  Sans: [
    'Albert Sans',
    'Figtree',
    'Hanken Grotesk',
    'IBM Plex Sans',
    'Instrument Sans',
    'Inter',
    'Manrope',
    'Montserrat',
    'Noto Sans',
    'Nunito',
    'Open Sans',
    'Outfit',
    'Oxanium',
    'Plus Jakarta Sans',
    'Public Sans',
    'Raleway',
    'Roboto',
    'Rubik',
    'Source Sans 3',
    'Space Grotesk',
    'Work Sans',
  ],
  Mono: ['Fira Code', 'Geist Mono', 'IBM Plex Mono', 'JetBrains Mono', 'Source Code Pro'],
  Serif: ['Bitter', 'EB Garamond', 'Lora', 'Noto Serif', 'Playfair Display', 'Roboto Slab'],
} as const;

export type FontName = (typeof FONT_GROUPS)[keyof typeof FONT_GROUPS][number];
/** A font that the app has to carry in its own files. */
export type EmbeddedFont = Exclude<FontName, 'Geist' | 'System'>;

export const FONTS: readonly FontName[] = Object.values(FONT_GROUPS).flat();

// GPUI picks a font by the name inside its files, one file for each weight.
const FONT_WEIGHTS = ['Regular', 'Medium', 'SemiBold'];

export const isEmbedded = (font: FontName): font is EmbeddedFont =>
  font !== 'Geist' && font !== 'System';

export const fontFiles = (font: EmbeddedFont) =>
  FONT_WEIGHTS.map((weight) => `${font.replaceAll(' ', '')}-${weight}.ttf`);

/** Where to download the files of a font. */
export const fontUrl = (font: EmbeddedFont) =>
  // The files of Inter on Google Fonts have another family name, one for each size.
  font === 'Inter'
    ? 'https://github.com/rsms/inter/releases'
    : `https://fonts.google.com/specimen/${font.replaceAll(' ', '+')}`;

export const MAX_RADIUS = 16;

export type BaseName = keyof typeof BASES;
export type ColorName = keyof typeof COLORS;
export type StyleName = keyof typeof STYLES;

export interface Choices {
  style: StyleName;
  base: BaseName;
  /** A name of the list, or any color as six hexadecimal digits. Null is the one of the base. */
  color: ColorName | { hex: Hex } | null;
  radius: number;
  font: FontName;
}

/** What the library looks like before any change. */
export const DEFAULTS: Choices = {
  style: 'Reef',
  base: 'Iron',
  color: null,
  radius: STYLES.Reef.radius,
  font: 'Geist',
};

const channels = (hex: Hex) =>
  [0, 2, 4].map((start) => Number.parseInt(hex.slice(start, start + 2), 16));

function mix(from: Hex, to: Hex, amount: number): Hex {
  const target = channels(to);
  return channels(from)
    .map((value, index) => Math.round(value * (1 - amount) + target[index] * amount))
    .map((value) => value.toString(16).padStart(2, '0'))
    .join('')
    .toUpperCase();
}

function luminance(hex: Hex): number {
  const [red, green, blue] = channels(hex)
    .map((value) => value / 255)
    .map((value) => (value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4));
  return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
}

/** Contrast ratio of WCAG, from 1 to 21. */
export function contrast(first: Hex, second: Hex): number {
  const [darker, lighter] = [luminance(first), luminance(second)].sort((a, b) => a - b);
  return (lighter + 0.05) / (darker + 0.05);
}

function surfaces({ base, style }: Choices, mode: Mode): Surfaces {
  const [step50, step100, step200, step400, step500, step800, step900, step950] = BASES[base];
  const colors: Surfaces =
    mode === 'light'
      ? {
          window: 'FFFFFF',
          card: 'FFFFFF',
          text: step950,
          muted: step100,
          mutedText: step500,
          border: step200,
          ring: step400,
          primary: step900,
          onPrimary: step50,
        }
      : {
          window: step950,
          card: step900,
          text: step50,
          muted: step800,
          mutedText: step400,
          ring: step500,
          primary: step200,
          onPrimary: step900,
        };
  const { window, card, line, lines }: Style = STYLES[style];
  if (window === 'pure') {
    colors.text = mode === 'light' ? '000000' : 'FFFFFF';
    if (mode === 'dark') {
      colors.window = '000000';
      colors.card = mix(step950, '000000', 0.3);
    }
  }
  if (mode === 'light' && (window === 'tinted' || card === 'filled')) {
    colors.mutedText = mix(colors.mutedText, colors.text, 0.25);
  }
  if (window === 'tinted' && mode === 'light') {
    colors.window = colors.muted;
    // One step further, so that what is selected still shows on the window.
    colors.muted = mix(colors.muted, colors.text, 0.06);
  }
  if (card === 'filled') {
    colors.card = colors.muted;
    // One step further, so that what is muted still shows on a card.
    colors.muted = mix(colors.muted, colors.text, 0.08);
  }
  if (lines === 'none') {
    // A field and a switch still need an edge on the card.
    colors.input = mix(colors.muted, colors.text, 0.1);
    if (card === 'filled') colors.border = colors.muted;
    else colors.border = mode === 'dark' ? colors.card : colors.window;
  }
  if (line) colors.border = mix(colors.window, colors.text, line);
  return colors;
}

/** The fields of `ThemeColors` that the choices set, in the order of the library. */
export function themeColors(choices: Choices, mode: Mode): Record<string, Hex> {
  const { window, card, text, muted, mutedText, ...colors } = surfaces(choices, mode);
  const { input } = colors;
  let { primary, onPrimary, ring, border } = colors;
  const { color } = choices;
  if (color) {
    primary = typeof color === 'string' ? COLORS[color][mode] : color.hex;
    ring = primary;
    onPrimary = contrast(primary, 'FFFFFF') >= contrast(primary, '0A0A0A') ? 'FFFFFF' : '0A0A0A';
  }
  const style: Style = STYLES[choices.style];
  if (style.lines === 'primary') border = mix(window, primary, 0.4);
  return {
    background: window,
    foreground: text,
    card,
    card_foreground: text,
    popover: card,
    popover_foreground: text,
    primary,
    primary_foreground: onPrimary,
    secondary: muted,
    secondary_foreground: mode === 'dark' ? text : colors.primary,
    muted,
    muted_foreground: mutedText,
    ...(border && { border, input: input ?? border }),
    ring,
  };
}

/** Rust code that turns the built-in theme into the chosen one. It leaves out what stays the same. */
export function themeCode(choices: Choices, mode: Mode): string {
  const builtIn: Record<string, string> = theme[mode];
  const colors = Object.entries(themeColors(choices, mode))
    .filter(([name, hex]) => builtIn[name] !== `#${hex.toLowerCase()}`)
    .map(([name, hex]) => `theme.colors.${name} = rgb(0x${hex}).into();`);
  const changes = [...colors];
  const hasRadius = choices.radius !== DEFAULTS.radius;
  if (hasRadius) changes.unshift(`theme.radius = px(${choices.radius}.);`);
  if (choices.font !== DEFAULTS.font) {
    const family = choices.font === 'System' ? '.SystemUIFont' : choices.font;
    changes.unshift(`theme.font_family = "${family}".into();`);
  }
  if (changes.length === 0) return `use ruxtui::Theme;\n\nTheme::${mode}().apply(cx);`;
  const helpers = [hasRadius && 'px', colors.length > 0 && 'rgb'].filter(Boolean);
  const imports = [
    ...(helpers.length > 1 ? [`use gpui::{${helpers.join(', ')}};`] : []),
    ...(helpers.length === 1 ? [`use gpui::${helpers[0]};`] : []),
    'use ruxtui::Theme;',
    '',
  ];
  const fonts = isEmbedded(choices.font)
    ? [
        'cx.text_system()',
        '    .add_fonts(vec![',
        ...fontFiles(choices.font).map(
          (file) => `        include_bytes!("../assets/fonts/${file}").into(),`,
        ),
        '    ])',
        '    .expect("failed to add the fonts");',
        '',
      ]
    : [];
  return [
    ...imports,
    ...fonts,
    `let mut theme = Theme::${mode}();`,
    ...changes,
    'theme.apply(cx);',
  ].join('\n');
}

const pick = <T>(list: readonly T[], random: () => number) =>
  list[Math.floor(random() * list.length)];

const names = <T extends object>(options: T) => Object.keys(options) as (keyof T)[];

export function shuffle(random = Math.random): Choices {
  const style = pick(names(STYLES), random);
  return {
    style,
    base: pick(names(BASES), random),
    color: pick([null, ...names(COLORS)], random),
    radius: STYLES[style].radius,
    font: pick(FONTS, random),
  };
}
