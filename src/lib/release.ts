import release from '@/data/release.json';

export { release };

/** False for a component that is documented but not yet in the version on crates.io. */
export function isReleased(slug: string): boolean {
  return release.components.includes(slug);
}
