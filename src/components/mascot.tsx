import Image from 'next/image';

import dark from '../../public/images/hero-dark.png';
import light from '../../public/images/hero-light.png';

const ART = {
  alt: 'RuxtUI mascot: a smiling orange crab in front of the RuxtUI logo',
  sizes: '(min-width: 64rem) 28vw, 13rem',
  fetchPriority: 'high',
} as const;

export function Mascot() {
  return (
    <>
      {/* Not preloaded: the browser skips the version that the theme hides. */}
      <Image {...ART} alt={ART.alt} src={light} className="h-auto w-full dark:hidden" />
      <Image {...ART} alt={ART.alt} src={dark} className="hidden h-auto w-full dark:block" />
    </>
  );
}
