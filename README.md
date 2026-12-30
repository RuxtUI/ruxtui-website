# RuxtUI Website

[![CI](https://github.com/RuxtUI/ruxtui-website/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/RuxtUI/ruxtui-website/actions/workflows/ci.yml)

Official website and documentation for RuxtUI, the native component library for GPUI.

## Requirements

- Node.js 22
- pnpm 10
- Google Chrome, only for the browser tests
- To update the previews: `ruxtui-core` cloned alongside, Rust with the `wasm32-unknown-unknown` target and `wasm-bindgen`

## Technologies

- Next.js 16 + React 19 + TypeScript
- Fumadocs + MDX
- Tailwind CSS v4
- WebAssembly previews, built from the `ruxtui-core` Showcase
- Vitest + Playwright

## Configuration

```bash
cp .env.example .env.local
```

| Variable               | Description                                                                         |
| ---------------------- | ----------------------------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL` | Public address of the site, used in metadata and in the sitemap. Optional on Vercel |

`pnpm sync` also reads `WASM_BINDGEN` from the shell: the path to `wasm-bindgen`, when it is not in `PATH`.

## Installation and running

```bash
pnpm install
pnpm dev        # http://localhost:3000
```

## Other commands

```bash
pnpm build                # production build
pnpm start                # serves the production build
pnpm test                 # unit tests
pnpm coverage             # unit tests with coverage
pnpm test:browser         # browser tests, after pnpm build
pnpm typecheck            # type checking
pnpm lint                 # lint
pnpm format               # formatting
pnpm sync                 # rebuilds previews, example code and API tables from ruxtui-core
pnpm sync --skip-build    # the same, without compiling the previews
pnpm check:samples        # compiles the Rust code of the docs against ruxtui-core
```
