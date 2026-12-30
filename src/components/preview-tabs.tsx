'use client';

import { useState, type ReactNode } from 'react';

import { Segmented, VIEWS, type View } from './segmented';
import { ViewStack } from './view-stack';

interface PreviewTabsProps {
  title: string;
  preview: ReactNode;
  code: ReactNode;
}

/** Shows an example either running or as code. */
export function PreviewTabs({ title, preview, code }: PreviewTabsProps) {
  const [view, setView] = useState<View>('preview');
  return (
    <div className="not-prose my-6 overflow-hidden rounded-xl border bg-fd-muted/70">
      <div className="flex py-1 pr-1 pl-1.5">
        <Segmented
          label={`${title}: preview or code`}
          options={VIEWS}
          value={view}
          onChange={setView}
        />
      </div>
      <ViewStack
        view={view}
        preview={preview}
        code={code}
        className="rounded-t-xl border-t bg-fd-background"
      />
    </div>
  );
}
