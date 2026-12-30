import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';

/**
 * A host that clones only the latest commits, as Vercel does, makes Git date every older
 * file with the oldest commit of the clone. Those dates are wrong, so nobody should see them.
 */
export function readCloneEdges(cwd = process.cwd()): Set<number> {
  const git = (...args: string[]) =>
    execFileSync('git', args, { cwd, encoding: 'utf8', stdio: 'pipe' }).trim();
  try {
    if (git('rev-parse', '--is-shallow-repository') !== 'true') return new Set();
    const commits = readFileSync(
      git('rev-parse', '--path-format=absolute', '--git-path', 'shallow'),
    )
      .toString()
      .split('\n')
      .filter(Boolean);
    const dates = git('show', '-s', '--format=%cI%n%aI', ...commits).split('\n');
    return new Set(dates.map((date) => Date.parse(date)));
  } catch {
    return new Set();
  }
}

let edges: Set<number> | undefined;

/** The day a page last changed, or undefined when Git cannot tell. */
export function pageDate(page: { data: { lastModified?: Date } }): Date | undefined {
  edges ??= readCloneEdges();
  const date = page.data.lastModified;
  return date && !edges.has(date.getTime()) ? date : undefined;
}

export function formatDate(date: Date): string {
  return date.toLocaleDateString('en', { dateStyle: 'long', timeZone: 'UTC' });
}
