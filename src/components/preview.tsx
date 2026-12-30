'use client';

import { useTheme } from 'next-themes';
import { useCallback, useEffect, useRef, useState } from 'react';

import showcase from '@/generated/showcase.json';

type Status = 'loading' | 'ready' | 'unsupported' | 'failed';

const NOTES: Record<Exclude<Status, 'ready'>, string> = {
  loading: 'Loading preview',
  unsupported: 'This preview needs a browser with WebGPU or WebGL 2.',
  failed: 'The preview could not start. Reload the page to try again.',
};

// Every mounted preview holds a graphics context, so only the ones near the screen stay.
const NEARBY = '600px 0px';

function isStatus(value: unknown): value is Status {
  return value === 'ready' || value === 'unsupported' || value === 'failed';
}

interface PreviewProps {
  /** Example id, such as `button/variants`. */
  example: string;
  /** Name announced by screen readers. */
  title: string;
  className?: string;
}

/** Runs a compiled example inside an iframe, following the theme of the site. */
export function Preview({ example, title, className = '' }: PreviewProps) {
  const { resolvedTheme } = useTheme();
  const container = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLIFrameElement>(null);
  const enter = useRef<HTMLButtonElement>(null);
  const [source, setSource] = useState<string | null>(null);
  const [status, setStatus] = useState<Status>('loading');
  const dark = resolvedTheme === 'dark';
  const isDark = useRef(dark);

  const send = useCallback((message: object) => {
    frame.current?.contentWindow?.postMessage(message, window.location.origin);
  }, []);
  const sendTheme = useCallback(() => send({ type: 'theme', dark: isDark.current }), [send]);

  useEffect(() => {
    isDark.current = dark;
    sendTheme();
  }, [dark, sendTheme]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setStatus('loading');
        if (!entry.isIntersecting) return setSource(null);
        const query = new URLSearchParams({
          example,
          theme: isDark.current ? 'dark' : 'light',
          v: showcase.version,
        });
        setSource(`/preview/index.html?${query}`);
      },
      { rootMargin: NEARBY },
    );
    observer.observe(container.current!);
    return () => observer.disconnect();
  }, [example]);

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

  return (
    <div ref={container} className={`relative overflow-hidden ${className}`}>
      {source && (
        <iframe
          ref={frame}
          src={source}
          title={title}
          tabIndex={-1}
          className={`absolute inset-0 size-full transition-opacity duration-150 ${
            status === 'ready' ? 'opacity-100' : 'opacity-0'
          }`}
        />
      )}
      {status === 'ready' ? (
        <button
          ref={enter}
          type="button"
          onClick={() => send({ type: 'enter' })}
          className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-10 focus:rounded-md focus:border focus:bg-fd-background focus:px-3 focus:py-1.5 focus:text-xs focus:text-fd-foreground"
        >
          Use this preview with the keyboard. Press Escape twice to leave.
        </button>
      ) : (
        <p
          role="status"
          className="absolute inset-0 flex items-center justify-center px-6 text-center text-sm text-fd-muted-foreground"
        >
          {NOTES[status]}
        </p>
      )}
    </div>
  );
}
