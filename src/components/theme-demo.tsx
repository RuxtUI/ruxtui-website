'use client';

import { Moon, Sun } from 'lucide-react';
import { useState } from 'react';

import { FormPlaceholder } from './placeholders';
import { Preview } from './preview';

const MODES = [
  { mode: 'light', label: 'Light', Icon: Sun },
  { mode: 'dark', label: 'Dark', Icon: Moon },
] as const;

/** One running component whose theme changes apart from the site around it. */
export function ThemeDemo() {
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');
  return (
    <div className="overflow-hidden rounded-xl border">
      <div className="flex items-center justify-between border-b bg-fd-muted/50 px-3 py-2">
        <p className="text-sm text-fd-muted-foreground" id="theme-demo">
          Theme of this component
        </p>
        <div
          role="group"
          aria-labelledby="theme-demo"
          className="flex rounded-lg border bg-fd-background p-0.5"
        >
          {MODES.map(({ mode, label, Icon }) => (
            <button
              key={mode}
              type="button"
              aria-pressed={theme === mode}
              onClick={() => setTheme(mode)}
              className="flex h-8 items-center gap-1.5 rounded-md px-3 text-xs font-medium text-fd-muted-foreground transition-colors focus-visible:ring-2 focus-visible:ring-fd-ring focus-visible:outline-none aria-pressed:bg-fd-secondary aria-pressed:text-fd-foreground motion-reduce:transition-none"
            >
              <Icon aria-hidden className="size-3.5" />
              {label}
            </button>
          ))}
        </div>
      </div>
      <Preview
        example="field/form"
        title="Form preview"
        theme={theme}
        start="desktop"
        placeholder={<FormPlaceholder />}
        className={`h-[28rem] lg:h-[26rem] ${theme === 'dark' ? 'bg-[#0a0a0a] text-[#fafafa]' : 'bg-white text-[#0a0a0a]'}`}
      />
    </div>
  );
}
