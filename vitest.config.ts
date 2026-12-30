import { readFileSync } from 'node:fs';
import { basename } from 'node:path';
import { fileURLToPath } from 'node:url';

import { fumadocsMdx } from 'fumadocs-mdx/vite';
import { defineConfig } from 'vitest/config';

/** Next.js imports an image as its address and dimensions. Vite only gives the address. */
const nextImages = {
  name: 'next-images',
  enforce: 'pre' as const,
  load(id: string) {
    if (!id.endsWith('.png')) return;
    const png = readFileSync(id);
    const image = {
      src: `/${basename(id)}`,
      width: png.readUInt32BE(16),
      height: png.readUInt32BE(20),
    };
    return `export default ${JSON.stringify(image)}`;
  },
};

export default defineConfig({
  plugins: [nextImages, fumadocsMdx({ macro: { include: ['src/**/*.ts'] } })],
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
  test: {
    // The cache keeps the old list of pages after someone adds one.
    fsModuleCache: false,
    include: ['tests/**/*.test.{ts,tsx}'],
    server: { deps: { inline: [/fumadocs/, /geist/] } },
    coverage: {
      include: ['src/**/*.{ts,tsx}', 'scripts/**/*.mjs', 'public/preview/*.mjs'],
      reporter: ['text'],
      thresholds: { lines: 90 },
    },
  },
});
