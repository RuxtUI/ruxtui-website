import { ServerCodeBlock } from 'fumadocs-ui/components/codeblock.rsc';

/** Rust code that fills the height of its container and scrolls. */
export function FullCode({ code }: { code: string }) {
  return (
    <ServerCodeBlock
      lang="rust"
      code={code.trimEnd()}
      codeblock={{
        className: 'my-0 h-full rounded-none border-0 bg-transparent shadow-none',
        viewportProps: { className: 'h-full max-h-none' },
      }}
    />
  );
}
