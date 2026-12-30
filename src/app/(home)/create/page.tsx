import type { Metadata } from 'next';

import { SampleColumns } from '@/components/samples';
import { ThemeBuilder } from '@/components/theme-builder';
import { createRoute } from '@/lib/site';
import { THEME_FONTS } from '@/lib/theme-fonts';

const title = 'Create a theme for your GPUI app';
const description =
  'Pick the colors, corners and font of RuxtUI, see them on the components, check the contrast and copy the Rust code of the theme.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: createRoute },
  openGraph: { title, description, url: createRoute },
};

export default function CreatePage() {
  return (
    <ThemeBuilder fonts={THEME_FONTS}>
      <SampleColumns />
    </ThemeBuilder>
  );
}
