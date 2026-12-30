import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';

import { afterEach, beforeEach, expect, test, vi } from 'vitest';

import { asModule, moduleName, rustBlocks } from '../scripts/check-samples.mjs';
import {
  assertBindgen,
  buildShowcase,
  changelogPage,
  lockedVersion,
  sync,
} from '../scripts/sync-core.mjs';

let root: string;
let core: string;
let site: string;

async function write(file: string, content: string) {
  await mkdir(path.dirname(file), { recursive: true });
  await writeFile(file, content);
}

beforeEach(async () => {
  root = await mkdtemp(path.join(tmpdir(), 'ruxtui-sync-'));
  core = path.join(root, 'core');
  site = path.join(root, 'site');
  const library = path.join(core, 'crates/ruxtui/src');
  const examples = path.join(core, 'apps/showcase/src/examples');
  await write(path.join(core, 'Cargo.toml'), '');
  await write(path.join(core, 'CHANGELOG.md'), '# Changelog\n\n## 0.1.0 - 2026-12-29\n');
  await write(path.join(core, 'Cargo.lock'), 'name = "wasm-bindgen"\nversion = "0.2.1"\n');
  await write(
    path.join(library, 'theme.rs'),
    [
      '/// Theme.',
      'pub struct Theme {',
      '}',
      '',
      'impl Theme {',
      '    pub fn light() -> Self {',
      '                background: hex(0xFFFFFF),',
      '    }',
      '',
      '    pub fn dark() -> Self {',
      '                border: white().opacity(0.10),',
      '    }',
      '}',
      '',
    ].join('\n'),
  );
  await write(path.join(library, 'tokens.rs'), '');
  await write(
    path.join(library, 'components/icon/lucide.rs'),
    '    Check "check" r#"<path />"#;\n',
  );
  await write(
    path.join(library, 'components/calendar/date.rs'),
    '/// Day.\npub struct Date(civil::Date);\n',
  );
  await write(path.join(examples, 'mod.rs'), '');
  await write(path.join(examples, 'overview.rs'), 'mod cards;\n');
  await write(path.join(examples, 'overview/cards.rs'), 'fn cards() {}\n');
  await write(
    path.join(examples, 'button/sizes.rs'),
    'use ruxtui::Button;\r\n\r\n#[cfg(test)]\r\nmod tests {}\r\n',
  );
});

afterEach(() => rm(root, { recursive: true, force: true }));

async function fakeBuild(_: string, output: string) {
  await writeFile(path.join(output, 'ruxtui_showcase.js'), 'js');
  await writeFile(path.join(output, 'ruxtui_showcase_bg.wasm'), 'wasm');
}

test('writes examples without tests, the API and a version', async () => {
  await sync({ core, site, build: fakeBuild });
  const generated = async (name: string) =>
    JSON.parse(await readFile(path.join(site, 'src/generated', name), 'utf8'));
  expect(await generated('examples.json')).toEqual({
    'button/sizes': { snippet: 'use ruxtui::Button;', source: 'use ruxtui::Button;\n' },
  });
  expect(await generated('icons.json')).toEqual([
    { constant: 'Check', name: 'check', shapes: '<path />' },
  ]);
  expect(Object.keys((await generated('api.json')).items)).toEqual(['Date', 'Theme']);
  expect(await generated('theme.json')).toEqual({
    light: { background: '#ffffff' },
    dark: { border: 'rgb(255 255 255 / 10%)' },
  });
  const { version } = await generated('showcase.json');
  expect(version).toMatch(/^[0-9a-f]{12}$/);

  const changelog = await readFile(path.join(site, 'content/docs/changelog.md'), 'utf8');
  expect(changelog).toContain('title: Changelog');

  const again = await sync({ core, site, skipBuild: true });
  expect(again.showcase.version).toBe(version);
});

test('turns the changelog into a page', () => {
  const page = changelogPage(
    '# Changelog\r\n\r\nThe format.\r\n\r\n## Unreleased\r\n\r\n- New.\r\n',
  );
  expect(page).toMatch(/---\n\n## Next version\n\n- New\.\n$/);
  expect(page).not.toContain('The format.');
});

test('explains a missing core or a missing build', async () => {
  await expect(sync({ core: path.join(root, 'nope'), site })).rejects.toThrow('--core');
  await expect(sync({ core, site, skipBuild: true })).rejects.toThrow('without --skip-build');
});

test('requires the same wasm-bindgen version as the lockfile', () => {
  expect(() => assertBindgen('wasm-bindgen 0.2.1\n', '0.2.1')).not.toThrow();
  expect(() => assertBindgen('wasm-bindgen 0.2.0\n', '0.2.1')).toThrow('found 0.2.0');
  expect(() => assertBindgen('', '0.2.1')).toThrow('cargo install wasm-bindgen-cli');
  expect(() => lockedVersion('', 'wasm-bindgen')).toThrow('not in the Cargo.lock');
});

test('builds in order and stops at the first missing tool', async () => {
  const tools = (broken?: string) =>
    vi.fn((command: string, args: string[]) => ({
      ok: broken !== `${command} ${args[0]}`,
      output: broken === `${command} ${args[0]}` ? '' : 'wasm-bindgen 0.2.1 wasm32-unknown-unknown',
    }));
  const build = (execute: ReturnType<typeof tools>) =>
    buildShowcase(core, 'out', { execute, env: { WASM_BINDGEN: 'bindgen' } });

  const execute = tools();
  await build(execute);
  expect(execute.mock.calls.map(([command]) => command)).toEqual([
    'bindgen',
    'rustup',
    'cargo',
    'bindgen',
  ]);
  await expect(build(tools('rustup target'))).rejects.toThrow('rustup target add');
  await expect(build(tools('cargo build'))).rejects.toThrow('could not build');
  await expect(build(tools('bindgen --target'))).rejects.toThrow('could not generate');
});

test('keeps the paths of this computer out of the published previews', async () => {
  const execute = vi.fn((_command: string, _args: string[]) => ({
    ok: true,
    output: 'wasm-bindgen 0.2.1 wasm32-unknown-unknown',
  }));
  const env = { CARGO_HOME: '/home/someone/.cargo', RUSTUP_HOME: '/home/someone/.rustup' };
  await buildShowcase(core, 'out', { execute, env });

  const cargo = execute.mock.calls.find(([command]) => command === 'cargo');
  expect(cargo?.[1].slice(0, 3)).toEqual(['build', '--profile', 'wasm']);
  const flags = cargo?.[1].at(-1);
  expect(flags).toContain('--remap-path-prefix=/home/someone/.cargo=/cargo');
  expect(flags).toContain('--remap-path-prefix=/home/someone/.rustup=/rustup');
  expect(flags).toContain('=/ruxtui-core');
});

test('turns documentation samples into compilable modules', () => {
  const [fragment, program] = rustBlocks(
    '```rust\nButton::new("a", "A");\n```\n\n```bash\nls\n```\n\n```rust title="main.rs"\nfn main() {}\n```\n',
  );
  expect(asModule(fragment)).toContain('cx: &mut App) {\nButton::new("a", "A");\n}');
  expect(asModule(program)).toBe('fn main() {}\n');
});

test('turns the path of a page into a module name', () => {
  expect(moduleName('components/empty-state.mdx')).toBe('components_empty_state');
  expect(moduleName('components\\button.mdx')).toBe('components_button');
});
