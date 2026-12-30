import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';

import { snippet } from './snippet.mjs';

/** The part of an example worth showing: everything before its tests. */
export function displaySource(source) {
  const [code] = source.replace(/\r\n/g, '\n').split(/^#\[cfg\(test\)\]$/m);
  return `${code.trim()}\n`;
}

/** Reads `<component>/<name>.rs` files into `{ "<component>/<name>": { snippet, source } }`. */
export async function readExamples(directory) {
  const examples = {};
  const components = await readdir(directory, { withFileTypes: true });
  for (const component of components.filter((entry) => entry.isDirectory())) {
    const files = await readdir(path.join(directory, component.name));
    for (const file of files) {
      if (!file.endsWith('.rs') || file === 'mod.rs') continue;
      const text = await readFile(path.join(directory, component.name, file), 'utf8');
      const source = displaySource(text);
      examples[`${component.name}/${path.basename(file, '.rs')}`] = {
        snippet: snippet(source),
        source,
      };
    }
  }
  return Object.fromEntries(Object.entries(examples).sort(([a], [b]) => a.localeCompare(b)));
}
