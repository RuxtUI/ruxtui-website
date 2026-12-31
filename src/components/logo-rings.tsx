import type { Ref } from 'react';
import { preload } from 'react-dom';

import styles from './logo-rings.module.css';

/** Rings that spread from the logo, with a wave of orange that runs through them. */
export function LogoRings({ rings, paused }: { rings: Ref<HTMLDivElement>; paused: boolean }) {
  preload('/images/logo-rings.svg', { as: 'image', crossOrigin: 'anonymous' });
  return (
    <div
      ref={rings}
      aria-hidden
      className={`pointer-events-none absolute top-1/2 left-1/2 -z-10 -translate-1/2 overflow-hidden bg-[#e4e4e4] dark:bg-[#2a2a2a] ${styles.rings}`}
    >
      <div data-paused={paused} className={styles.wave} />
      <div className={styles.pointer} />
    </div>
  );
}
