'use client';

import { useEffect, useRef, useState, type PointerEvent, type ReactNode } from 'react';

import { LogoRings } from './logo-rings';

interface HeroProps {
  logo: ReactNode;
  /** What goes below the words and the logo, over the rings. */
  below: ReactNode;
  children: ReactNode;
}

/** First screen of the site: the words beside the logo, whose rings light up near the pointer. */
export function Hero({ logo, below, children }: HeroProps) {
  const stage = useRef<HTMLDivElement>(null);
  const rings = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(stage.current!);
    return () => observer.disconnect();
  }, []);

  function moveLight(x: string, y: string) {
    rings.current?.style.setProperty('--pointer-x', x);
    rings.current?.style.setProperty('--pointer-y', y);
  }

  function follow(event: PointerEvent) {
    const { left, top } = rings.current!.getBoundingClientRect();
    moveLight(`${event.clientX - left}px`, `${event.clientY - top}px`);
  }

  return (
    <div
      onPointerMove={follow}
      onPointerLeave={() => moveLight('-15rem', '-15rem')}
      className="relative isolate flex w-full flex-col overflow-hidden pt-14 pb-16 sm:pt-20 sm:pb-24"
    >
      <div
        ref={stage}
        className="page-width flex w-full flex-col items-center gap-10 lg:flex-row-reverse lg:justify-between lg:gap-16 lg:pt-6 lg:pb-10"
      >
        <div className="relative mt-2 w-52 shrink-0 lg:mt-0 lg:w-[clamp(20rem,28vw,30rem)]">
          <LogoRings rings={rings} paused={!visible} />
          {logo}
        </div>
        <div className="flex max-w-3xl min-w-0 flex-col items-center text-center lg:flex-1 lg:items-start lg:text-left">
          {children}
        </div>
      </div>
      {below}
    </div>
  );
}
