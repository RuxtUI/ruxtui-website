'use client';

import { X } from 'lucide-react';
import { useId, useRef } from 'react';

import { CopyButton } from './copy-button';
import { RustLines } from './rust-lines';
import { fontFiles, fontUrl, isEmbedded, type FontName } from '@/lib/theme-builder';

const RING = 'focus-visible:ring-2 focus-visible:ring-fd-ring focus-visible:outline-none';

/** A button that opens the Rust code of the theme over the page. */
export function CodeDialog({ code, font }: { code: string; font: FontName }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const copy = useRef<HTMLButtonElement>(null);
  const title = useId();
  const open = () => {
    dialog.current?.showModal();
    copy.current?.focus();
  };
  const close = () => dialog.current?.close();
  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        onClick={open}
        className={`h-9 rounded-lg bg-fd-primary text-fd-primary-foreground transition-colors hover:bg-fd-primary/85 motion-reduce:transition-none pointer-coarse:h-11 ${RING}`}
      >
        Get code
      </button>
      <dialog
        ref={dialog}
        aria-labelledby={title}
        // The content covers the dialog, so only a click on the backdrop has the dialog as target.
        onClick={(event) => event.target === event.currentTarget && close()}
        className="m-auto w-[min(40rem,calc(100vw-2rem))] max-w-none overflow-hidden rounded-2xl border bg-fd-background font-normal text-fd-foreground shadow-xl backdrop:bg-black/55"
      >
        <div className="flex max-h-[calc(100dvh-4rem)] flex-col gap-4 p-4 sm:p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 id={title} className="text-lg leading-6 font-semibold tracking-tight">
                Your theme in Rust
              </h2>
              <p className="mt-1 text-sm leading-6 text-fd-muted-foreground">
                Run it after <code>ruxtui::init</code>, when your app starts.
              </p>
            </div>
            <button
              type="button"
              aria-label="Close the code"
              onClick={close}
              className={`grid size-8 shrink-0 place-items-center rounded-lg text-fd-muted-foreground transition-colors hover:bg-fd-muted hover:text-fd-foreground motion-reduce:transition-none pointer-coarse:size-11 ${RING}`}
            >
              <X aria-hidden className="size-4" />
            </button>
          </div>
          {isEmbedded(font) && (
            <p className="text-sm leading-6 text-fd-muted-foreground">
              A desktop app brings its own fonts. Download{' '}
              <a
                href={fontUrl(font)}
                target="_blank"
                rel="noreferrer"
                className={`rounded-sm font-medium text-fd-foreground underline underline-offset-4 ${RING}`}
              >
                {font}
              </a>{' '}
              and put these static files in <code>assets/fonts</code>, next to <code>src</code>:{' '}
              {fontFiles(font).join(', ')}. The build puts them inside your program.
            </p>
          )}
          <pre
            tabIndex={0}
            aria-label="Rust code of the theme"
            role="region"
            className={`min-h-0 overflow-auto rounded-lg border bg-fd-muted/55 p-4 font-mono text-[0.8125rem] leading-5 focus-visible:ring-inset ${RING}`}
          >
            <RustLines code={code} />
          </pre>
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={close}
              className={`h-9 rounded-lg border px-3 text-[0.8125rem] font-medium transition-colors hover:bg-fd-muted motion-reduce:transition-none max-sm:flex-1 pointer-coarse:h-11 ${RING}`}
            >
              Close
            </button>
            <CopyButton
              ref={copy}
              text={code}
              label="Copy code"
              primary
              className="max-sm:flex-1"
            />
          </div>
        </div>
      </dialog>
    </>
  );
}
