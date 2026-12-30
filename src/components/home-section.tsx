import type { ReactNode } from 'react';

interface HomeSectionProps {
  id: string;
  title: string;
  text: ReactNode;
  children: ReactNode;
  /** Puts the words beside the content instead of above it. */
  split?: boolean;
}

export function HomeSection({ id, title, text, children, split = false }: HomeSectionProps) {
  const layout = split ? 'grid gap-10 lg:grid-cols-[5fr_7fr] lg:gap-16' : 'flex flex-col gap-10';
  const words = split ? 'max-w-xl' : 'grid gap-3 lg:grid-cols-2 lg:gap-16';
  return (
    <section aria-labelledby={id} className="border-t">
      <div className={`mx-auto w-full max-w-6xl px-4 py-16 sm:py-20 ${layout}`}>
        <div className={words}>
          <h2
            id={id}
            className="scroll-mt-20 text-2xl font-semibold tracking-tight text-balance sm:text-3xl"
          >
            {title}
          </h2>
          <div className={`leading-7 text-pretty text-fd-muted-foreground ${split ? 'mt-3' : ''}`}>
            {text}
          </div>
        </div>
        <div className="min-w-0">{children}</div>
      </div>
    </section>
  );
}
