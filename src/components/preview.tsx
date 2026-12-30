'use client';

import { Play } from 'lucide-react';
import { useTheme } from 'next-themes';
import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';

import showcase from '@/generated/showcase.json';

type Status = 'loading' | 'ready' | 'unsupported' | 'failed';

const NOTES: Record<Exclude<Status, 'ready'>, string> = {
  loading: 'Loading preview',
  unsupported: 'This preview needs a browser with WebGPU or WebGL 2.',
  failed: 'The preview could not start. Reload the page to try again.',
};

// Every mounted preview holds a graphics context, so only the ones near the screen stay.
const NEARBY = '600px 0px';

// Same as the `lg` breakpoint.
const DESKTOP = '(min-width: 64rem)';

function isStatus(value: unknown): value is Status {
  return value === 'ready' || value === 'unsupported' || value === 'failed';
}

/** The module is large, so people who save data decide for themselves when to load it. */
function canStartAlone(start: 'near' | 'desktop'): boolean {
  const { connection } = navigator as Navigator & { connection?: { saveData?: boolean } };
  if (connection?.saveData) return false;
  return start === 'near' || window.matchMedia(DESKTOP).matches;
}

/** Runs the callback when the page has finished loading, so a preview never delays it. */
function afterLoad(callback: () => void): () => void {
  if (document.readyState === 'complete') {
    callback();
    return () => {};
  }
  window.addEventListener('load', callback, { once: true });
  return () => window.removeEventListener('load', callback);
}

interface PreviewProps {
  /** Example id, such as `button/variants`. */
  example: string;
  /** Name announced by screen readers. */
  title: string;
  className?: string;
  /** `near` starts close to the screen. `desktop` does that too, but asks on small screens. */
  start?: 'near' | 'desktop';
  /** Fixes the theme. Without it, the preview follows the site. */
  theme?: 'light' | 'dark';
  /** Holds the place of the components while they load. */
  placeholder?: ReactNode;
}

/** Runs a compiled example inside an iframe, following the theme of the site. */
export function Preview({
  example,
  title,
  className = '',
  start = 'near',
  theme,
  placeholder,
}: PreviewProps) {
  const { resolvedTheme } = useTheme();
  const container = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLIFrameElement>(null);
  const enter = useRef<HTMLButtonElement>(null);
  const [source, setSource] = useState<string | null>(null);
  const [status, setStatus] = useState<Status>('loading');
  const [asks, setAsks] = useState(false);
  const dark = (theme ?? resolvedTheme) === 'dark';
  const isDark = useRef(dark);

  const send = useCallback((message: object) => {
    frame.current?.contentWindow?.postMessage(message, window.location.origin);
  }, []);
  const sendTheme = useCallback(() => send({ type: 'theme', dark: isDark.current }), [send]);

  const run = useCallback(() => {
    const query = new URLSearchParams({
      example,
      theme: isDark.current ? 'dark' : 'light',
      v: showcase.version,
    });
    setSource((current) => current ?? `/preview/index.html?${query}`);
  }, [example]);

  useEffect(() => {
    isDark.current = dark;
    sendTheme();
  }, [dark, sendTheme]);

  useEffect(() => {
    let cancel = () => {};
    const observer = new IntersectionObserver(
      ([entry]) => {
        cancel();
        setStatus('loading');
        if (!entry.isIntersecting) return setSource(null);
        const alone = canStartAlone(start);
        setAsks(!alone);
        if (alone) cancel = afterLoad(run);
      },
      { rootMargin: NEARBY },
    );
    observer.observe(container.current!);
    return () => {
      cancel();
      observer.disconnect();
    };
  }, [run, start]);

  useEffect(() => {
    const receive = (event: MessageEvent) => {
      if (event.origin !== window.location.origin) return;
      if (!event.source || event.source !== frame.current?.contentWindow) return;
      if (event.data?.type === 'leave') enter.current?.focus();
      if (!isStatus(event.data?.type)) return;
      setStatus(event.data.type);
      // The theme may have changed while the module was loading.
      sendTheme();
    };
    window.addEventListener('message', receive);
    return () => window.removeEventListener('message', receive);
  }, [sendTheme]);

  const ready = status === 'ready';

  return (
    <div ref={container} className={`relative overflow-hidden ${className}`}>
      {!ready && placeholder && (
        <div aria-hidden className="absolute inset-0">
          {placeholder}
        </div>
      )}
      {source && (
        <iframe
          ref={frame}
          src={source}
          title={title}
          tabIndex={-1}
          className={`absolute inset-0 size-full transition-opacity duration-200 motion-reduce:transition-none ${
            ready ? 'opacity-100' : 'pointer-events-none opacity-0'
          }`}
        />
      )}
      {ready && (
        <button
          ref={enter}
          type="button"
          onClick={() => send({ type: 'enter' })}
          className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-10 focus:rounded-md focus:border focus:bg-fd-background focus:px-3 focus:py-1.5 focus:text-xs focus:text-fd-foreground"
        >
          Use this preview with the keyboard. Press Escape twice to leave.
        </button>
      )}
      {!ready && (
        <div
          className={`absolute inset-0 flex justify-center px-6 text-center ${
            placeholder ? 'items-end pb-4' : 'items-center'
          }`}
        >
          {asks && !source ? (
            <button
              type="button"
              onClick={run}
              aria-label={`Run live preview of ${title}`}
              className="flex h-10 items-center gap-2 rounded-lg border bg-fd-background px-4 text-sm font-medium text-fd-foreground transition-colors hover:bg-fd-muted focus-visible:ring-2 focus-visible:ring-fd-ring focus-visible:outline-none motion-reduce:transition-none"
            >
              <Play aria-hidden className="size-3.5" />
              Run live preview
            </button>
          ) : (
            <p
              role="status"
              className={
                placeholder && status === 'loading'
                  ? 'absolute right-3 bottom-3 rounded-md border bg-fd-background px-2 py-0.5 text-xs text-fd-muted-foreground'
                  : 'self-center rounded-lg bg-fd-background px-3 py-1.5 text-sm text-fd-muted-foreground'
              }
            >
              {NOTES[status]}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
