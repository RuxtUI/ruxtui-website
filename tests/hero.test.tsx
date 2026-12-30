// @vitest-environment jsdom
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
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
    glow: container.querySelector<HTMLElement>('[data-paused]')!,
  };
}

test('lights the rings near the pointer until it leaves', () => {
  const { hero, glow } = renderHero();
  fireEvent.pointerMove(hero, { clientX: 120, clientY: 80 });
  expect(glow.style.getPropertyValue('--pointer-x')).toBe('120px');
  expect(glow.style.getPropertyValue('--pointer-y')).toBe('80px');
  fireEvent.pointerLeave(hero);
  expect(glow.style.getPropertyValue('--pointer-x')).toBe('-50%');
});

test('stops the wave out of view and when someone pauses it', () => {
  const { glow } = renderHero();
  expect(glow.dataset.paused).toBe('false');
  scrollTo(false);
  expect(glow.dataset.paused).toBe('true');
  scrollTo(true);
  expect(glow.dataset.paused).toBe('false');

  fireEvent.click(screen.getByRole('button', { name: 'Pause the logo animation' }));
  expect(glow.dataset.paused).toBe('true');
  fireEvent.click(screen.getByRole('button', { name: 'Play the logo animation' }));
  expect(glow.dataset.paused).toBe('false');
});
