import { spawnSync } from 'node:child_process';
import { copyFile, mkdir, readdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { lockedVersion } from './sync-core.mjs';

const PRELUDE = `use gpui::{prelude::*, *};
use ruxtui::{tokens::{text, weight, space, ControlSize, TextToken as _}, *};
`;

/** Rust code blocks of an MDX page. */
export function rustBlocks(mdx) {
  return [...mdx.replace(/\r\n/g, '\n').matchAll(/^```rust[^\n]*\n([\s\S]*?)^```$/gm)].map(
    ([, code]) => code,
  );
}

/** Turns a sample into a module. Fragments go inside a function. */
export function asModule(code) {
  if (/^fn main\(/m.test(code)) return code;
  return `${PRELUDE}\nfn sample(window: &mut Window, cx: &mut App) {\n${code}}\n`;
}

/** Rust module name for a page, which may have hyphens in its path. */
export function moduleName(file) {
  return file.replace(/\.mdx$/, '').replaceAll(/\W/g, '_');
}

/* v8 ignore start */
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const site = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
  const project = path.join(site, '.samples');
  const sources = path.join(project, 'src');
  const core = path.resolve(site, '..', 'ruxtui-core');
  const library = path.join(core, 'crates', 'ruxtui').replaceAll('\\', '/');
  await mkdir(sources, { recursive: true });
  await copyFile(path.join(core, 'rust-toolchain.toml'), path.join(project, 'rust-toolchain.toml'));
  const gpui = lockedVersion(await readFile(path.join(core, 'Cargo.lock'), 'utf8'), 'gpui');
  await writeFile(
    path.join(project, 'Cargo.toml'),
    `[package]
name = "samples"
version = "0.0.0"
edition = "2024"

[workspace]

[dependencies]
gpui = "${gpui}"
gpui_platform = "${gpui}"
ruxtui = { path = "${library}" }
`,
  );

  const content = path.join(site, 'content', 'docs');
  const modules = [];
  for (const file of await readdir(content, { recursive: true })) {
    if (!file.endsWith('.mdx')) continue;
    const blocks = rustBlocks(await readFile(path.join(content, file), 'utf8'));
    const page = moduleName(file);
    for (const [index, code] of blocks.entries()) {
      const name = `${page}_${index + 1}`;
      await writeFile(path.join(sources, `${name}.rs`), asModule(code));
      modules.push(`mod ${name};`);
    }
  }
  await writeFile(path.join(sources, 'lib.rs'), ['#![allow(unused)]', ...modules, ''].join('\n'));
  console.log(`Checking ${modules.length} code samples against ruxtui-core.`);
  const { status } = spawnSync('cargo', ['check', '--quiet'], {
    cwd: project,
    stdio: 'inherit',
  });
  process.exitCode = status ?? 1;
}
/* v8 ignore stop */
