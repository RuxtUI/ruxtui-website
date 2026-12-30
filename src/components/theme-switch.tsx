'use client';

import { Moon, Sun } from 'lucide-react';
import { flushSync } from 'react-dom';

import { useSiteTheme } from '@/lib/use-site-theme';

const THEMES = [
  { id: 'light', Icon: Sun },
  { id: 'dark', Icon: Moon },
] as const;

/** Follows the system until someone picks the other theme, and again once they go back. */
export function ThemeSwitch({ className = '' }: { className?: string }) {
  const { current, systemTheme, setTheme } = useSiteTheme();
  const next = current === 'dark' ? 'light' : 'dark';

  function toggle() {
    const choice = next === systemTheme ? 'system' : next;
    if (!document.startViewTransition) return setTheme(choice);
    document.startViewTransition(() => flushSync(() => setTheme(choice)));
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={current ? `Switch to ${next} theme` : 'Switch theme'}
      className={`inline-flex items-center rounded-full border p-1 text-fd-muted-foreground transition-colors hover:text-fd-foreground focus-visible:ring-2 focus-visible:ring-fd-ring focus-visible:outline-none motion-reduce:transition-none ${className}`}
    >
      {THEMES.map(({ id, Icon }) => (
        <span
          key={id}
          className={`flex size-6.5 items-center justify-center rounded-full ${
            current === id ? 'bg-fd-accent text-fd-accent-foreground' : ''
          }`}
        >
          <Icon aria-hidden fill="currentColor" className="size-3.5" />
        </span>
      ))}
    </button>
  );
}
