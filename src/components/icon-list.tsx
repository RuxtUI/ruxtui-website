'use client';

import { Check, Search } from 'lucide-react';
import { Fragment, useDeferredValue, useEffect, useMemo, useState } from 'react';

interface LucideIcon {
  constant: string;
  name: string;
  shapes: string;
}

const PAGE = 96;

function matches(icon: LucideIcon, words: string[]) {
  return words.every(
    (word) => icon.name.includes(word) || icon.constant.toLowerCase().includes(word),
  );
}

/** Every icon of the library. A click copies its Rust name. */
export function IconList() {
  const [icons, setIcons] = useState<LucideIcon[] | null>(null);
  const [query, setQuery] = useState('');
  const [limit, setLimit] = useState(PAGE);
  const [notice, setNotice] = useState('');
  const [copied, setCopied] = useState<string | null>(null);
  const search = useDeferredValue(query);

  useEffect(() => {
    // The drawings weigh more than the page, so they load apart from it.
    import('@/generated/icons.json').then((module) => setIcons(module.default));
  }, []);

  const found = useMemo(() => {
    const words = search
      .toLowerCase()
      .split(/[\s-]+/)
      .filter(Boolean);
    return icons?.filter((icon) => matches(icon, words)) ?? [];
  }, [icons, search]);

  async function copy({ constant }: LucideIcon) {
    const code = `IconName::${constant}`;
    try {
      await navigator.clipboard.writeText(code);
      setCopied(constant);
      setNotice(`Copied ${code}`);
    } catch {
      setCopied(null);
      setNotice(`Your browser blocked the copy. The name is ${code}`);
    }
  }

  const count = `${found.length} ${found.length === 1 ? 'icon' : 'icons'}`;

  return (
    <div className="not-prose my-6">
      <label className="flex h-9 items-center gap-2 rounded-lg border px-3 focus-within:ring-2 focus-within:ring-fd-ring">
        <Search aria-hidden className="size-4 text-fd-muted-foreground" />
        <input
          type="search"
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setLimit(PAGE);
            setCopied(null);
            setNotice('');
          }}
          placeholder="Search icons"
          aria-label="Search icons"
          className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-fd-muted-foreground"
        />
      </label>
      <p role="status" className="my-3 text-sm text-fd-muted-foreground">
        {icons ? notice || count : 'Loading icons'}
      </p>
      <ul className="grid min-h-64 grid-cols-[repeat(auto-fill,minmax(6.5rem,1fr))] content-start gap-2">
        {found.slice(0, limit).map((icon) => (
          <li key={icon.name}>
            <button
              type="button"
              onClick={() => copy(icon)}
              aria-label={`Copy IconName::${icon.constant}`}
              className={`relative flex h-full w-full flex-col items-center gap-2 rounded-lg border px-2 py-4 transition-colors hover:bg-fd-muted focus-visible:ring-2 focus-visible:ring-fd-ring focus-visible:outline-none motion-reduce:transition-none ${
                copied === icon.constant ? 'border-fd-foreground/40 bg-fd-muted/60' : ''
              }`}
            >
              {copied === icon.constant && (
                <Check aria-hidden className="absolute top-2 right-2 size-3.5 text-fd-foreground" />
              )}
              <svg
                aria-hidden
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="size-5"
                dangerouslySetInnerHTML={{ __html: icon.shapes }}
              />
              <span className="w-full text-center text-xs break-words text-fd-muted-foreground">
                {icon.constant.split(/(?=[A-Z])/).map((word, index) => (
                  <Fragment key={index}>
                    {word}
                    <wbr />
                  </Fragment>
                ))}
              </span>
            </button>
          </li>
        ))}
      </ul>
      {found.length > limit && (
        <button
          type="button"
          onClick={() => setLimit(limit + PAGE)}
          className="mt-4 h-9 w-full rounded-lg border text-sm font-medium transition-colors hover:bg-fd-muted focus-visible:ring-2 focus-visible:ring-fd-ring focus-visible:outline-none motion-reduce:transition-none"
        >
          Show more
        </button>
      )}
    </div>
  );
}
