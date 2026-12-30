import Image from 'next/image';

/** The mark is white, so the light theme inverts it. Always shown next to the name. */
export function Logo({ size = 28, preload = true }: { size?: number; preload?: boolean }) {
  return (
    <Image
      src="/images/logo.png"
      alt=""
      width={size}
      height={size}
      preload={preload}
      className="invert dark:invert-0"
    />
  );
}
