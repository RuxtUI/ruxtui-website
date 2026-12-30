import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';

import { snippet } from './snippet.mjs';

/** The part of an example worth showing: everything before its tests. */
export function displaySource(source) {
  const [code] = source.replace(/\r\n/g, '\n').split(/^#\[cfg\(test\)\]$/m);
  return `${code.trim()}\n`;
}

/**
 * Reads `<component>/<name>.rs` files into `{ "<component>/<name>": { snippet, source } }`.
 * A folder beside a file of the same name holds parts of that file, not examples.
 */
export async function readExamples(directory) {
  const examples = {};
  const entries = await readdir(directory, { withFileTypes: true });
  const names = entries.map((entry) => entry.name);
  const components = entries.filter(
    (entry) => entry.isDirectory() && !names.includes(`${entry.name}.rs`),
  );
  for (const component of components) {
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
