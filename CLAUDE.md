# RuxtUI Website

Official website and documentation for RuxtUI. The library lives in `../ruxtui-core`. Read `../ruxtui-core/docs/design-direction.md` for the visual direction and the site plan.

## Language and writing

- Everything in this repository is in English: code, comments, docs, tests, page copy, commit messages.
- Never use em dashes. Use a comma, a colon, parentheses or a new sentence.
- Do not name other component libraries in code, comments, docs, commits or pull requests. RuxtUI stands on its own.
- Write plainly. State only what the library does today: no invented numbers, users or features.
- README: short and practical, with the sections Requirements, Technologies, Configuration, Installation and running, Other commands.

## Comments

- Do not write comments that restate the code. Prefer a better name.
- Comment only a reason the code cannot show.

## Design

- Keep to one look: neutral palette, Geist, 10px base radius, generous space, light and dark themes.
- Use the same color and radius values as `ruxtui-core`. The site and the components must look like one product.
- Icons come from Lucide, through `lucide-react`. No other icon set.
- Pages meet WCAG AA, work with the keyboard and fit small screens.

## Files

- Name files in kebab-case, in English, after what they hold: `hero-dark.png`, never `logo2.png`.
- Images of the site go in `public/images`, icons of the web app manifest in `public/icons`.
- Screenshots and test output never go in the repository. Save screenshots in `screenshots`, which Git ignores.
- `public/showcase`, `src/generated` and `content/docs/changelog.md` are written by `pnpm sync`. Do not edit them by hand.

## Tests

- Test everything: components, pages, navigation, search and every bug fix.
- Line coverage stays at 90% or more.
- Code samples shown in the docs must compile against `ruxtui-core`.

## Commits

- Always write commit messages in English: subject and body. The same goes for branch names and pull requests.
- Follow [Conventional Commits](https://www.conventionalcommits.org): `feat: add the Tabs component`, `fix: keep focus inside the dialog`. Other types: `docs`, `test`, `refactor`, `chore`.
- Write the subject in the imperative, in lowercase, without a final period and up to 72 characters.
- Work goes to `develop`, with one commit per feature. `main` only receives what is ready to publish.
- One subject per commit. Say why in the body when the subject is not enough.
