'use client';

import { Check, Clipboard } from 'lucide-react';
import { useEffect, useRef, useState, type Ref } from 'react';

const NOTICE_MS = 2000;
const NOTICES = { copied: 'Copied', blocked: 'Copy blocked' };
const SECONDARY = 'h-8 border bg-fd-background px-2.5 text-fd-foreground hover:bg-fd-muted';
const PRIMARY = 'h-9 min-w-34 bg-fd-primary px-3 text-fd-primary-foreground hover:bg-fd-primary/85';

type CopyButtonProps = {
  text: string;
  label?: string;
  primary?: boolean;
  className?: string;
  ref?: Ref<HTMLButtonElement>;
};

export function CopyButton({
  text,
  label = 'Copy',
  primary = false,
  className = '',
  ref,
}: CopyButtonProps) {
  const [state, setState] = useState<'idle' | keyof typeof NOTICES>('idle');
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
      ref={ref}
      type="button"
      onClick={copy}
      className={`flex items-center justify-center gap-1.5 rounded-lg text-[0.8125rem] font-medium transition-colors focus-visible:ring-2 focus-visible:ring-fd-ring focus-visible:outline-none motion-reduce:transition-none pointer-coarse:h-11 ${primary ? PRIMARY : SECONDARY} ${className}`}
    >
      <Icon aria-hidden className="size-3.5" />
      <span aria-live="polite">{state === 'idle' ? label : NOTICES[state]}</span>
    </button>
  );
}
