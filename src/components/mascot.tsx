import Image from 'next/image';

import dark from '../../public/images/hero-dark.png';
import light from '../../public/images/hero-light.png';

const ART = {
  alt: 'RuxtUI mascot: a smiling orange crab surrounded by cards, switches and a slider',
  sizes: '320px',
};

/** The artwork is symmetric around the crab, so it always sits in the middle of its section. */
export function Mascot() {
  return (
    <div className="mx-auto w-full max-w-72">
      {/* Not preloaded: the browser skips the version that the theme hides. */}
      <Image {...ART} alt={ART.alt} src={light} className="h-auto w-full dark:hidden" />
      <Image {...ART} alt={ART.alt} src={dark} className="hidden h-auto w-full dark:block" />
    </div>
  );
}
