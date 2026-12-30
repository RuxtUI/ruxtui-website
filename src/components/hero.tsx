import Image from 'next/image';

import dark from '../../public/images/hero-dark.png';
import light from '../../public/images/hero-light.png';

const ART = {
  alt: 'RuxtUI mascot: a smiling orange crab surrounded by cards, switches and a slider',
  sizes: '(min-width: 640px) 480px, 100vw',
};

export function Hero() {
  return (
    <div className="w-full max-w-88 sm:max-w-120">
      {/* Not preloaded: the browser skips the version that the theme hides. */}
      <Image {...ART} alt={ART.alt} src={light} className="h-auto w-full dark:hidden" />
      <Image {...ART} alt={ART.alt} src={dark} className="hidden h-auto w-full dark:block" />
    </div>
  );
}
