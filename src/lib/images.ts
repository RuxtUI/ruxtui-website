import { readFile } from 'node:fs/promises';
import path from 'node:path';

/** Social images are drawn without a browser, so pictures have to be embedded. */
export async function publicImage(file: string): Promise<string> {
  const image = await readFile(path.join(process.cwd(), 'public', file));
  return `data:image/png;base64,${image.toString('base64')}`;
}
