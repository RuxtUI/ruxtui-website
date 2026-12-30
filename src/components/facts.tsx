import { Monitor, Scale, Star } from 'lucide-react';

import { coreUrl } from '@/lib/site';

const LINK = 'flex items-center gap-2 transition-colors hover:text-fd-foreground';

/** What a visitor checks first: the source, the license and the platforms. */
export function Facts() {
  return (
    <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-fd-muted-foreground">
      <li>
        <a href={coreUrl} className={LINK}>
          <Star aria-hidden className="size-4" />
          Star on GitHub
        </a>
      </li>
      <li>
        <a href={`${coreUrl}/blob/main/LICENSE`} className={LINK}>
          <Scale aria-hidden className="size-4" />
          MIT license
        </a>
      </li>
      <li className="flex items-center gap-2">
        <Monitor aria-hidden className="size-4" />
        Windows, WebAssembly
      </li>
    </ul>
  );
}
