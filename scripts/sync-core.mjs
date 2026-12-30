import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync } from 'node:fs';
import { mkdir, readdir, readFile, writeFile } from 'node:fs/promises';
import { homedir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';

import { readExamples } from './lib/examples.mjs';
import { parseIcons, parseRustApi, parseThemeColors } from './lib/rust-api.mjs';

const TARGET = 'wasm32-unknown-unknown';
const MODULE = 'ruxtui_showcase';
/** Cargo profile of ruxtui-core that trades build time for a smaller module. */
const PROFILE = 'wasm';

export class SyncError extends Error {}

function run(command, args, options = {}) {
  const result = spawnSync(command, args, { encoding: 'utf8', ...options });
  return { ok: !result.error && result.status === 0, output: result.stdout ?? '' };
}

export function lockedVersion(cargoLock, name) {
  const version = cargoLock
    .replace(/\r\n/g, '\n')
    .match(new RegExp(`^name = "${name}"\nversion = "([^"]+)"`, 'm'));
  if (!version) throw new SyncError(`${name} is not in the Cargo.lock of ruxtui-core.`);
  return version[1];
}

export function assertBindgen(output, expected) {
  const found = output.match(/wasm-bindgen (\S+)/)?.[1];
  if (found === expected) return;
  throw new SyncError(
    `wasm-bindgen ${expected} is required, found ${found ?? 'none'}.\n` +
      `Install it with: cargo install wasm-bindgen-cli --version ${expected} --locked\n` +
      'or point the WASM_BINDGEN variable to its executable.',
  );
}

/**
 * Compiles the Showcase and writes its JavaScript bindings to `output`.
 *
 * @param {string} core
 * @param {string} output
 * @param {{ execute?: typeof run, env?: Record<string, string | undefined> }} [tools]
 */
export async function buildShowcase(core, output, { execute = run, env = process.env } = {}) {
  const bindgen = env.WASM_BINDGEN || 'wasm-bindgen';
  const lock = await readFile(path.join(core, 'Cargo.lock'), 'utf8');
  assertBindgen(execute(bindgen, ['--version']).output, lockedVersion(lock, 'wasm-bindgen'));

  const targets = execute('rustup', ['target', 'list', '--installed'], { cwd: core });
  if (!targets.output.includes(TARGET)) {
    throw new SyncError(
      `The ${TARGET} target is missing.\nInstall it from ruxtui-core with: rustup target add ${TARGET}`,
    );
  }

  // Panic messages keep source paths, which would publish the name of the user who built them.
  const cargoHome = env.CARGO_HOME || path.join(homedir(), '.cargo');
  const rustupHome = env.RUSTUP_HOME || path.join(homedir(), '.rustup');
  const remap = [
    `${cargoHome}=/cargo`,
    `${rustupHome}=/rustup`,
    `${path.resolve(core)}=/ruxtui-core`,
  ];
  const flags = JSON.stringify(remap.map((paths) => `--remap-path-prefix=${paths}`));
  const cargo = [
    'build',
    '--profile',
    PROFILE,
    '--lib',
    '-p',
    'ruxtui-showcase',
    '--target',
    TARGET,
  ];
  cargo.push('--config', `target.${TARGET}.rustflags=${flags}`);
  if (!execute('cargo', cargo, { cwd: core, stdio: 'inherit' }).ok) {
    throw new SyncError('cargo could not build the Showcase. See its output above.');
  }

  const wasm = path.join(core, 'target', TARGET, PROFILE, `${MODULE}.wasm`);
  const bindings = ['--target', 'web', '--no-typescript', '--out-dir', output, wasm];
  if (!execute(bindgen, bindings, { stdio: 'inherit' }).ok) {
    throw new SyncError('wasm-bindgen could not generate the browser bindings.');
  }
}

export async function readApi(core) {
  const source = path.join(core, 'crates', 'ruxtui', 'src');
  const components = path.join(source, 'components');
  const files = (await readdir(components, { recursive: true }))
    .filter((file) => file.endsWith('.rs'))
    .sort()
    .map((file) => path.join(components, file));
  const api = {};
  for (const file of [...files, path.join(source, 'theme.rs'), path.join(source, 'tokens.rs')]) {
    Object.assign(api, parseRustApi(await readFile(file, 'utf8')));
  }
  return { items: api };
}

async function readIcons(core) {
  const file = path.join('crates', 'ruxtui', 'src', 'components', 'icon', 'lucide.rs');
  return parseIcons(await readFile(path.join(core, file), 'utf8'));
}

async function readTheme(core) {
  const file = path.join(core, 'crates', 'ruxtui', 'src', 'theme.rs');
  return parseThemeColors(await readFile(file, 'utf8'));
}

/** The changelog of the library as a page of the docs. */
export function changelogPage(changelog) {
  const text = changelog.replace(/\r\n/g, '\n');
  const releases = text
    .slice(text.indexOf('\n## ') + 1)
    .replace(/^## Unreleased$/m, '## Next version');
  return `---
title: Changelog
seoTitle: RuxtUI changelog
description: What each version of RuxtUI adds, changes and fixes, and what comes in the next one.
---

${releases}`;
}

async function showcaseVersion(directory) {
  const hash = createHash('sha256');
  for (const file of [`${MODULE}.js`, `${MODULE}_bg.wasm`]) {
    const location = path.join(directory, file);
    if (!existsSync(location)) {
      throw new SyncError(`${location} does not exist. Run pnpm sync without --skip-build.`);
    }
    hash.update(await readFile(location));
  }
  return hash.digest('hex').slice(0, 12);
}

export async function sync({ core, site, skipBuild = false, build = buildShowcase }) {
  if (!existsSync(path.join(core, 'Cargo.toml'))) {
    throw new SyncError(`ruxtui-core was not found at ${core}. Pass its location with --core.`);
  }
  const showcase = path.join(site, 'public', 'showcase');
  const generated = path.join(site, 'src', 'generated');
  await mkdir(showcase, { recursive: true });
  await mkdir(generated, { recursive: true });

  if (!skipBuild) await build(core, showcase);

  const data = {
    examples: await readExamples(path.join(core, 'apps', 'showcase', 'src', 'examples')),
    api: await readApi(core),
    icons: await readIcons(core),
    theme: await readTheme(core),
    showcase: { version: await showcaseVersion(showcase) },
  };
  for (const [name, value] of Object.entries(data)) {
    await writeFile(path.join(generated, `${name}.json`), `${JSON.stringify(value, null, 2)}\n`);
  }
  const changelog = await readFile(path.join(core, 'CHANGELOG.md'), 'utf8');
  const docs = path.join(site, 'content', 'docs');
  await mkdir(docs, { recursive: true });
  await writeFile(path.join(docs, 'changelog.md'), changelogPage(changelog));
  return data;
}

/* v8 ignore start */
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const site = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
  const { values } = parseArgs({
    options: {
      core: { type: 'string', default: path.join(site, '..', 'ruxtui-core') },
      'skip-build': { type: 'boolean', default: false },
    },
  });
  try {
    const { examples, api, icons } = await sync({
      core: path.resolve(values.core),
      site,
      skipBuild: values['skip-build'],
    });
    const items = Object.keys(api.items).length;
    console.log(
      `Synced ${Object.keys(examples).length} examples, ${items} API items and ${icons.length} icons.`,
    );
  } catch (error) {
    if (!(error instanceof SyncError)) throw error;
    console.error(error.message);
    process.exitCode = 1;
  }
}
/* v8 ignore stop */
