import type { Ref } from 'react';

import styles from './logo-rings.module.css';

const MARK = 'logo-rings-mark';

/** Outlines of the logo, from the outer one to the inner one: each covers the one before. */
const WIDTHS = [
  3317, 3065, 2829, 2609, 2401, 2205, 2021, 1849, 1689, 1537, 1395, 1261, 1135, 1017, 907, 803, 705,
  613, 527, 447, 371, 299, 233, 169, 111, 55,
];
const LINE = 3;

function Outlines({ defineMark = false }: { defineMark?: boolean }) {
  return (
    <svg viewBox="-1560 -1642 3744 3942" className="absolute inset-0 size-full">
      {defineMark && (
        <defs>
          <g id={MARK}>
            <path d="M66 4H413A148 148 0 0 1 453 295L619 461H524L340 277L384 233H413A81 81 0 0 0 413 71H227L293 136L245 183Z" />
            <path d="M11 138H107L221 251L336 138H432L108 461H12L173 299Z" />
            <path d="M19 513H612V653H19Z" />
          </g>
        </defs>
      )}
      <g className="fill-fd-background" strokeLinejoin="round">
        {WIDTHS.map((width) => (
          <g key={width}>
            <use href={`#${MARK}`} stroke="currentColor" strokeWidth={width} />
            <use href={`#${MARK}`} className="stroke-fd-background" strokeWidth={width - LINE} />
          </g>
        ))}
      </g>
    </svg>
  );
}

/** Rings that spread from the logo, with a wave of orange that runs through them. */
export function LogoRings({ glow, paused }: { glow: Ref<HTMLDivElement>; paused: boolean }) {
  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute top-1/2 left-1/2 -z-10 aspect-[3744/3942] w-[600%] -translate-1/2 text-[#e4e4e4] dark:text-[#2a2a2a] ${styles.rings}`}
    >
      <Outlines defineMark />
      <div
        ref={glow}
        data-paused={paused}
        className={`absolute inset-0 text-[#f15322] ${styles.glow}`}
      >
        <Outlines />
      </div>
    </div>
  );
}
