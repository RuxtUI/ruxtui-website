import Image from 'next/image';

import { appName } from '@/lib/site';

/** The mark is white, so the light theme inverts it. Always shown next to the name. */
export function Logo() {
  return (
    <Image
      src="/images/logo.png"
      alt=""
      width={28}
      height={28}
      preload
      className="invert dark:invert-0"
    />
  );
}

/** The logo and the name, as in the header and the footer. */
export function Brand() {
  return (
    <>
      <Logo />
      <span className="text-2xl/7 font-semibold tracking-[-0.02em]">{appName}</span>
    </>
  );
}
