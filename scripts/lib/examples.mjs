import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';

/** The part of an example worth showing: everything before its tests. */
export function displaySource(source) {
  const [code] = source.replace(/\r\n/g, '\n').split(/^#\[cfg\(test\)\]$/m);
  return `${code.trim()}\n`;
}

/** Reads `<component>/<name>.rs` files into `{ "<component>/<name>": code }`. */
export async function readExamples(directory) {
  const examples = {};
  const components = await readdir(directory, { withFileTypes: true });
  for (const component of components.filter((entry) => entry.isDirectory())) {
    const files = await readdir(path.join(directory, component.name));
    for (const file of files) {
      if (!file.endsWith('.rs') || file === 'mod.rs') continue;
      const source = await readFile(path.join(directory, component.name, file), 'utf8');
      examples[`${component.name}/${path.basename(file, '.rs')}`] = displaySource(source);
    }
  }
  return Object.fromEntries(Object.entries(examples).sort(([a], [b]) => a.localeCompare(b)));
}
