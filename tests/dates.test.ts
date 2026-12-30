import { execFileSync } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

import { afterAll, beforeAll, expect, test } from 'vitest';

import { readCloneEdges } from '@/lib/dates';

let folder: string;
const project = () => path.join(folder, 'project');
const shallow = () => path.join(folder, 'shallow');

function git(cwd: string, args: string[], date?: string) {
  const env = { ...process.env, GIT_AUTHOR_DATE: date, GIT_COMMITTER_DATE: date };
  execFileSync('git', args, { cwd, env, stdio: 'ignore' });
}

beforeAll(() => {
  folder = mkdtempSync(path.join(tmpdir(), 'ruxtui-dates-'));
  git(folder, ['init', 'project']);
  for (const day of ['01', '02', '03']) {
    writeFileSync(path.join(project(), `${day}.txt`), day);
    git(project(), ['add', '.']);
    const author = ['-c', 'user.name=Test', '-c', 'user.email=test@example.com'];
    const options = ['-c', 'commit.gpgsign=false', 'commit', '-m', day];
    git(project(), [...author, ...options], `2026-01-${day}T10:00:00Z`);
  }
  git(folder, ['clone', '--depth', '2', pathToFileURL(project()).href, 'shallow']);
}, 60_000);

afterAll(() => rmSync(folder, { recursive: true, force: true }));

test('finds the commit where a shallow clone was cut', () => {
  expect(readCloneEdges(shallow())).toEqual(new Set([Date.parse('2026-01-02T10:00:00Z')]));
});

test('trusts a complete clone, and a folder without Git', () => {
  expect(readCloneEdges(project()).size).toBe(0);
  expect(readCloneEdges(folder).size).toBe(0);
});
