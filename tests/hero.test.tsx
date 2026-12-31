// @vitest-environment jsdom
import { act, cleanup, fireEvent, render } from '@testing-library/react';
import { afterEach, beforeEach, expect, test, vi } from 'vitest';

import { Hero } from '@/components/hero';

let scrollTo: (isIntersecting: boolean) => void;

beforeEach(() => {
  vi.stubGlobal(
    'IntersectionObserver',
    class {
      constructor(callback: (entries: { isIntersecting: boolean }[]) => void) {
        scrollTo = (isIntersecting) => act(() => callback([{ isIntersecting }]));
      }
      observe() {}
      disconnect() {}
    },
  );
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

function renderHero() {
  const { container } = render(
    <Hero logo={<span>Logo</span>} below={<p>Preview</p>}>
      <h1>Title</h1>
    </Hero>,
  );
  return {
    hero: container.firstElementChild!,
    wave: container.querySelector<HTMLElement>('[data-paused]')!,
    rings: container.querySelector<HTMLElement>('[aria-hidden]')!,
  };
}

test('lights the rings near the pointer until it leaves', () => {
  const { hero, rings } = renderHero();
  fireEvent.pointerMove(hero, { clientX: 120, clientY: 80 });
  expect(rings.style.getPropertyValue('--pointer-x')).toBe('120px');
  expect(rings.style.getPropertyValue('--pointer-y')).toBe('80px');
  fireEvent.pointerLeave(hero);
  expect(rings.style.getPropertyValue('--pointer-x')).toBe('-15rem');
});

test('stops the wave out of view', () => {
  const { wave } = renderHero();
  expect(wave.dataset.paused).toBe('false');
  scrollTo(false);
  expect(wave.dataset.paused).toBe('true');
  scrollTo(true);
  expect(wave.dataset.paused).toBe('false');
});
