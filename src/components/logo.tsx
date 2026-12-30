import Image from 'next/image';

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
