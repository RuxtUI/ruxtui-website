import { useTheme } from 'next-themes';
import { useSyncExternalStore } from 'react';

const subscribe = () => () => {};

/** The theme of the site, or undefined on the server, which cannot know it. */
export function useSiteTheme() {
  const { resolvedTheme, ...theme } = useTheme();
  const mounted = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
  return {
    ...theme,
    current: mounted ? (resolvedTheme as 'light' | 'dark' | undefined) : undefined,
  };
}
