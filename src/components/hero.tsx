'use client';

import { Pause, Play } from 'lucide-react';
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
  const glow = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(stage.current!);
    return () => observer.disconnect();
  }, []);

  function moveGlow(x: string, y: string) {
    glow.current?.style.setProperty('--pointer-x', x);
    glow.current?.style.setProperty('--pointer-y', y);
  }

  function follow(event: PointerEvent) {
    const { left, top } = glow.current!.getBoundingClientRect();
    moveGlow(`${event.clientX - left}px`, `${event.clientY - top}px`);
  }

  const Icon = paused ? Play : Pause;

  return (
    <div
      onPointerMove={follow}
      onPointerLeave={() => moveGlow('-50%', '-50%')}
      className="page-gutter relative isolate flex w-full flex-col overflow-hidden pt-14 pb-16 sm:pt-20 sm:pb-24"
    >
      <div
        ref={stage}
        className="flex flex-col items-center gap-10 lg:flex-row-reverse lg:justify-between lg:gap-16 lg:pt-6 lg:pr-[6vw] lg:pb-10 lg:pl-[4vw]"
      >
        <div className="relative mt-2 w-52 shrink-0 lg:mt-0 lg:w-[clamp(20rem,28vw,32rem)]">
          <LogoRings glow={glow} paused={paused || !visible} />
          {logo}
        </div>
        <div className="flex max-w-3xl min-w-0 flex-col items-center text-center lg:flex-1 lg:items-start lg:text-left">
          {children}
        </div>
      </div>
      {below}
      <button
        type="button"
        onClick={() => setPaused(!paused)}
        aria-label={paused ? 'Play the logo animation' : 'Pause the logo animation'}
        className="absolute top-3 right-3 flex size-8 items-center justify-center rounded-md text-fd-muted-foreground transition-colors hover:bg-fd-muted hover:text-fd-foreground focus-visible:ring-2 focus-visible:ring-fd-ring focus-visible:outline-none motion-reduce:hidden pointer-coarse:size-11"
      >
        <Icon aria-hidden className="size-3.5" />
      </button>
    </div>
  );
}
