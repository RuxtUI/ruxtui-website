'use client';

import { Check, Clipboard } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

const NOTICE_MS = 2000;
const LABELS = { idle: 'Copy', copied: 'Copied', blocked: 'Copy blocked' };

export function CopyButton({ text, className = '' }: { text: string; className?: string }) {
  const [state, setState] = useState<keyof typeof LABELS>('idle');
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  async function copy() {
    clearTimeout(timer.current);
    try {
      await navigator.clipboard.writeText(text);
      setState('copied');
    } catch {
      setState('blocked');
    }
    timer.current = setTimeout(() => setState('idle'), NOTICE_MS);
  }

  const Icon = state === 'copied' ? Check : Clipboard;
  return (
    <button
      type="button"
      onClick={copy}
      className={`flex h-8 items-center gap-1.5 rounded-lg border bg-fd-background px-2.5 text-[0.8125rem] font-medium text-fd-foreground transition-colors hover:bg-fd-muted focus-visible:ring-2 focus-visible:ring-fd-ring focus-visible:outline-none motion-reduce:transition-none pointer-coarse:h-11 ${className}`}
    >
      <Icon aria-hidden className="size-3.5" />
      <span aria-live="polite">{LABELS[state]}</span>
    </button>
  );
}
