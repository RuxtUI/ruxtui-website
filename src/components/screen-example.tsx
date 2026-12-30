'use client';

import { Minus, Square, X } from 'lucide-react';
import { useState, type ReactNode } from 'react';

import { Segmented, VIEWS, type View } from './segmented';
import { ViewStack } from './view-stack';

interface ScreenExampleProps {
  id: string;
  title: string;
  description: string;
  /** Uses the whole width of the page. */
  wide: boolean;
  preview: ReactNode;
  code: ReactNode;
  children: ReactNode;
}

/** A part of an application in a drawn window, or its code. */
export function ScreenExample({
  id,
  title,
  description,
  wide,
  preview,
  code,
  children,
}: ScreenExampleProps) {
  const [view, setView] = useState<View>('preview');
  const heading = `${id}-title`;
  return (
    <section
      id={id}
      aria-labelledby={heading}
      className={`flex min-w-0 scroll-mt-20 flex-col ${wide ? 'min-[67.5rem]:col-span-2' : ''}`}
    >
      <div className="mb-4 flex flex-1 flex-wrap items-end justify-between gap-x-6 gap-y-3">
        <div className="flex-[1_1_18rem] self-start">
          <h2 id={heading} className="text-2xl font-semibold tracking-tight">
            {title}
          </h2>
          <p className="mt-1.5 max-w-152 leading-7 text-fd-muted-foreground">{description}</p>
        </div>
        <Segmented
          label={`${title}: preview or code`}
          options={VIEWS}
          value={view}
          onChange={setView}
        />
      </div>
      <ViewStack
        view={view}
        className={`rounded-xl border bg-fd-muted/55 ${wide ? 'h-168 sm:h-144' : 'h-160'}`}
        preview={
          <div className="grid h-full place-items-center p-[clamp(0.75rem,2.4vw,2.5rem)]">
            <div
              className={`flex size-full flex-col overflow-hidden rounded-xl border bg-fd-background shadow-[0_18px_40px_-18px_rgb(0_0_0/28%)] ${wide ? 'max-w-248' : 'max-w-120'}`}
            >
              <div
                aria-hidden
                className="grid h-9 shrink-0 grid-cols-[1fr_auto_1fr] items-center border-b px-3 text-[0.8125rem] text-fd-muted-foreground"
              >
                <span className="col-start-2">{title}</span>
                <span className="flex gap-4 justify-self-end">
                  <Minus className="size-3.5" />
                  <Square className="size-3" />
                  <X className="size-3.5" />
                </span>
              </div>
              {preview}
            </div>
          </div>
        }
        code={<div className="h-full bg-fd-background">{code}</div>}
      />
      {children}
    </section>
  );
}
