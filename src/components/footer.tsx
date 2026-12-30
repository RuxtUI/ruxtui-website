import Image from 'next/image';
import Link from 'next/link';

import { Logo } from './logo';
import {
  apiUrl,
  appName,
  changelogRoute,
  coreUrl,
  crateUrl,
  developer,
  developerLinks,
  licenseName,
  licenseUrl,
  mainLinks,
} from '@/lib/site';

const LINKS = [
  ...mainLinks,
  { text: 'Changelog', url: changelogRoute },
  { text: 'Source code', url: coreUrl },
  { text: 'crates.io', url: crateUrl },
  { text: 'API reference', url: apiUrl },
  { text: 'Contribute', url: `${coreUrl}/blob/main/CONTRIBUTING.md` },
];

const RINGS = [
  { radius: 150, opacity: 0.95 },
  { radius: 198, opacity: 0.88 },
  { radius: 250, opacity: 0.82 },
  { radius: 307, opacity: 0.75 },
];

const HOVER =
  'rounded-sm transition-colors hover:text-fd-foreground focus-visible:ring-2 focus-visible:ring-fd-ring focus-visible:outline-none motion-reduce:transition-none';
const LINK = `inline-flex items-center py-1 pointer-coarse:min-h-11 ${HOVER}`;
const DRAWING = 'mask-contain mask-no-repeat forced-colors:bg-[CanvasText]';

function Rings() {
  return (
    <svg
      viewBox="0 0 720 360"
      aria-hidden
      className="absolute bottom-0 left-1/2 -z-10 h-80 w-160 max-w-none -translate-x-1/2 mask-[radial-gradient(circle_at_50%_100%,#000_120px,transparent_235px)] min-[68.75rem]:h-90 min-[68.75rem]:w-180 min-[68.75rem]:mask-[radial-gradient(circle_at_50%_100%,#000_170px,transparent_350px)]"
    >
      <g className="fill-none stroke-[#f15322]" strokeWidth={1.5}>
        {RINGS.map(({ radius, opacity }) => (
          <circle key={radius} cx={360} cy={360} r={radius} opacity={opacity} />
        ))}
      </g>
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="relative isolate overflow-hidden border-t">
      <Rings />
      <div className="page-width grid w-full gap-x-12 gap-y-10 pt-14 text-sm text-fd-muted-foreground sm:grid-cols-2 min-[68.75rem]:grid-cols-3">
        <div className="flex flex-col gap-4">
          <p className="flex items-center gap-2.5 text-3xl font-semibold tracking-tight text-fd-foreground">
            <Logo size={44} preload={false} />
            {appName}
          </p>
          <p className="max-w-80 text-[0.9375rem] leading-6">
            Native interface components for GPUI, open source under the{' '}
            <a href={licenseUrl} className={`underline underline-offset-4 ${HOVER}`}>
              {licenseName}
            </a>
            .
          </p>
        </div>
        <Image
          src="/images/ferris.png"
          alt=""
          width={301}
          height={196}
          sizes="13.5rem"
          className="col-span-full mt-32 -mb-6.5 h-auto w-54 self-end justify-self-center order-last min-[68.75rem]:order-none min-[68.75rem]:col-span-1 min-[68.75rem]:mt-44"
        />
        <div className="flex flex-col gap-8 min-[68.75rem]:items-end min-[68.75rem]:pb-10">
          <nav
            aria-label="Site"
            className="flex flex-wrap gap-x-6 gap-y-1 min-[68.75rem]:justify-end"
          >
            {LINKS.map(({ text, url }) => (
              <Link key={url} href={url} className={LINK}>
                {text}
              </Link>
            ))}
          </nav>
          <div className="flex flex-col gap-2.5 text-[0.8125rem] leading-5 min-[68.75rem]:mt-auto min-[68.75rem]:items-end">
            <div
              role="img"
              aria-label={`Signature of ${developer}`}
              className={`aspect-[788/198] w-32 bg-current mask-[url(/images/signature.svg)] ${DRAWING}`}
            />
            <p className="flex items-center gap-1.5">
              Made in
              <Image src="/images/flag-of-brazil.png" alt="Brazil" width={20} height={15} />
              for
              <span
                role="img"
                aria-label="Rust"
                className={`size-5 bg-fd-foreground mask-[url(/images/rust.svg)] ${DRAWING}`}
              />
            </p>
            <nav aria-label={developer} className="flex gap-5">
              {developerLinks.map(({ text, url }) => (
                <a key={url} href={url} className={LINK}>
                  {text}
                </a>
              ))}
            </nav>
          </div>
        </div>
      </div>
    </footer>
  );
}
