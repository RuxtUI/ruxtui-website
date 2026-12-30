const TOKENS = /("[^"]*"|\b(?:let|mut|use)\b|=|0x[0-9A-F]+|\b\d+\.?|\bTheme\b|\b[a-z_]+!?(?=\())/g;

function color(token: string): string | undefined {
  if (token.startsWith('"')) return 'text-[#032f62] dark:text-[#9ecbff]';
  if (/^(let|mut|use|=)$/.test(token)) return 'text-[#b31d28] dark:text-[#f97583]';
  if (/^\d/.test(token)) return 'text-[#005cc5] dark:text-[#79b8ff]';
  return 'text-[#6f42c1] dark:text-[#b392f0]';
}

/** Colors the few forms of Rust that the theme builder writes, without a highlighter in the browser. */
export function RustLines({ code }: { code: string }) {
  return (
    <code>
      {code.split(TOKENS).map((part, index) =>
        // The separators are at the odd positions.
        index % 2 === 1 ? (
          <span key={index} className={color(part)}>
            {part}
          </span>
        ) : (
          part
        ),
      )}
    </code>
  );
}
