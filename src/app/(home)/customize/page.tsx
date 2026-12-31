import type { Metadata } from 'next';

import { SampleColumns } from '@/components/samples';
import { ThemeBuilder } from '@/components/theme-builder';
import { customizeRoute } from '@/lib/site';
import { THEME_FONTS } from '@/lib/theme-fonts';

const title = 'Customize the theme of your GPUI app';
const description =
  'Pick the colors, corners and font of RuxtUI, see them on the components and copy the Rust code of the theme.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: customizeRoute },
  openGraph: { title, description, url: customizeRoute },
};

export default function CustomizePage() {
  return (
    <ThemeBuilder fonts={THEME_FONTS}>
      <SampleColumns />
    </ThemeBuilder>
  );
}
