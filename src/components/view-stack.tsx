import type { ReactNode } from 'react';

import type { View } from './segmented';

interface ViewStackProps {
  view: View;
  preview: ReactNode;
  code: ReactNode;
  className?: string;
}

/** The preview and its code in the same place. */
export function ViewStack({ view, preview, code, className = '' }: ViewStackProps) {
  const showsCode = view === 'code';
  return (
    <div className={`relative overflow-hidden ${className}`}>
      {/* Only invisible, because a preview without a size stops and loses its state. */}
      <div className={showsCode ? 'invisible absolute inset-0' : 'h-full'}>{preview}</div>
      <div hidden={!showsCode} className="h-full">
        {code}
      </div>
    </div>
  );
}
