import Link from 'fumadocs-core/link';
import type { ReactNode } from 'react';

const STYLES = {
  primary: 'bg-fd-primary text-fd-primary-foreground hover:bg-fd-primary/85',
  outline: 'border bg-fd-background hover:bg-fd-muted',
};

interface LinkButtonProps {
  href: string;
  variant?: keyof typeof STYLES;
  children: ReactNode;
}

export function LinkButton({ href, variant = 'primary', children }: LinkButtonProps) {
  return (
    <Link
      href={href}
      className={`flex h-10 items-center gap-2 rounded-lg px-4 text-sm font-medium transition-colors focus-visible:ring-3 focus-visible:ring-fd-ring/50 focus-visible:outline-none ${STYLES[variant]}`}
    >
      {children}
    </Link>
  );
}
