import Link from 'fumadocs-core/link';
import { Fragment } from 'react';

const PARTS = /(`[^`]+`|\[[^\]]+\]\([^)]+\))/;

/** Code and links inside a sentence. Longer Markdown belongs in an MDX page. */
export function InlineMarkdown({ text }: { text: string }) {
  return text.split(PARTS).map((part, index) => {
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (link) {
      return (
        <Link
          key={index}
          href={link[2]}
          className="font-medium text-fd-foreground underline underline-offset-4"
        >
          {link[1]}
        </Link>
      );
    }
    if (part.startsWith('`')) {
      return (
        <code
          key={index}
          className="rounded-md border bg-fd-muted px-1 py-0.5 font-mono text-[0.8125em] text-fd-foreground"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    return <Fragment key={index}>{part}</Fragment>;
  });
}
