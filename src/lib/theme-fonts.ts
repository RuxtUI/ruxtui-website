import {
  Albert_Sans,
  Figtree,
  Hanken_Grotesk,
  IBM_Plex_Sans,
  Instrument_Sans,
  Inter,
  Manrope,
  Montserrat,
  Noto_Sans,
  Nunito,
  Open_Sans,
  Outfit,
  Oxanium,
  Plus_Jakarta_Sans,
  Public_Sans,
  Raleway,
  Roboto,
  Rubik,
  Source_Sans_3,
  Space_Grotesk,
  Work_Sans,
  Fira_Code,
  Geist_Mono,
  IBM_Plex_Mono,
  JetBrains_Mono,
  Source_Code_Pro,
  Bitter,
  EB_Garamond,
  Lora,
  Noto_Serif,
  Playfair_Display,
  Roboto_Slab,
} from 'next/font/google';

import type { FontName } from './theme-builder';

// Next.js reads these calls while it builds, so each one has to stand on its own.
const albertSans = Albert_Sans({ subsets: ['latin'], preload: false });
const figtree = Figtree({ subsets: ['latin'], preload: false });
const hankenGrotesk = Hanken_Grotesk({ subsets: ['latin'], preload: false });
const ibmPlexSans = IBM_Plex_Sans({ subsets: ['latin'], preload: false });
const instrumentSans = Instrument_Sans({ subsets: ['latin'], preload: false });
const inter = Inter({ subsets: ['latin'], preload: false });
const manrope = Manrope({ subsets: ['latin'], preload: false });
const montserrat = Montserrat({ subsets: ['latin'], preload: false });
const notoSans = Noto_Sans({ subsets: ['latin'], preload: false });
const nunito = Nunito({ subsets: ['latin'], preload: false });
const openSans = Open_Sans({ subsets: ['latin'], preload: false });
const outfit = Outfit({ subsets: ['latin'], preload: false });
const oxanium = Oxanium({ subsets: ['latin'], preload: false });
const plusJakartaSans = Plus_Jakarta_Sans({ subsets: ['latin'], preload: false });
const publicSans = Public_Sans({ subsets: ['latin'], preload: false });
const raleway = Raleway({ subsets: ['latin'], preload: false });
const roboto = Roboto({ subsets: ['latin'], preload: false });
const rubik = Rubik({ subsets: ['latin'], preload: false });
const sourceSans3 = Source_Sans_3({ subsets: ['latin'], preload: false });
const spaceGrotesk = Space_Grotesk({ subsets: ['latin'], preload: false });
const workSans = Work_Sans({ subsets: ['latin'], preload: false });
const firaCode = Fira_Code({ subsets: ['latin'], preload: false });
const geistMono = Geist_Mono({ subsets: ['latin'], preload: false });
const ibmPlexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  preload: false,
});
const jetBrainsMono = JetBrains_Mono({ subsets: ['latin'], preload: false });
const sourceCodePro = Source_Code_Pro({ subsets: ['latin'], preload: false });
const bitter = Bitter({ subsets: ['latin'], preload: false });
const ebGaramond = EB_Garamond({ subsets: ['latin'], preload: false });
const lora = Lora({ subsets: ['latin'], preload: false });
const notoSerif = Noto_Serif({ subsets: ['latin'], preload: false });
const playfairDisplay = Playfair_Display({ subsets: ['latin'], preload: false });
const robotoSlab = Roboto_Slab({ subsets: ['latin'], preload: false });

/** CSS family of each font. The browser downloads a font only when the drawings use it. */
export const THEME_FONTS: Partial<Record<FontName, string>> = {
  System: 'system-ui, sans-serif',
  'Albert Sans': albertSans.style.fontFamily,
  Figtree: figtree.style.fontFamily,
  'Hanken Grotesk': hankenGrotesk.style.fontFamily,
  'IBM Plex Sans': ibmPlexSans.style.fontFamily,
  'Instrument Sans': instrumentSans.style.fontFamily,
  Inter: inter.style.fontFamily,
  Manrope: manrope.style.fontFamily,
  Montserrat: montserrat.style.fontFamily,
  'Noto Sans': notoSans.style.fontFamily,
  Nunito: nunito.style.fontFamily,
  'Open Sans': openSans.style.fontFamily,
  Outfit: outfit.style.fontFamily,
  Oxanium: oxanium.style.fontFamily,
  'Plus Jakarta Sans': plusJakartaSans.style.fontFamily,
  'Public Sans': publicSans.style.fontFamily,
  Raleway: raleway.style.fontFamily,
  Roboto: roboto.style.fontFamily,
  Rubik: rubik.style.fontFamily,
  'Source Sans 3': sourceSans3.style.fontFamily,
  'Space Grotesk': spaceGrotesk.style.fontFamily,
  'Work Sans': workSans.style.fontFamily,
  'Fira Code': firaCode.style.fontFamily,
  'Geist Mono': geistMono.style.fontFamily,
  'IBM Plex Mono': ibmPlexMono.style.fontFamily,
  'JetBrains Mono': jetBrainsMono.style.fontFamily,
  'Source Code Pro': sourceCodePro.style.fontFamily,
  Bitter: bitter.style.fontFamily,
  'EB Garamond': ebGaramond.style.fontFamily,
  Lora: lora.style.fontFamily,
  'Noto Serif': notoSerif.style.fontFamily,
  'Playfair Display': playfairDisplay.style.fontFamily,
  'Roboto Slab': robotoSlab.style.fontFamily,
};
