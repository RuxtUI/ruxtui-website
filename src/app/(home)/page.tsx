import { ServerCodeBlock } from 'fumadocs-ui/components/codeblock.rsc';
import { ArrowRight, ArrowUpRight, Check, ChevronRight } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';

import { ComponentCard } from '@/components/component-gallery';
import { CopyCommand } from '@/components/copy-command';
import { HomeSection } from '@/components/home-section';
import { InlineMarkdown } from '@/components/inline-markdown';
import { JsonLd } from '@/components/json-ld';
import { LinkButton } from '@/components/link-button';
import { Mascot } from '@/components/mascot';
import { Preview } from '@/components/preview';
import { ShowcaseTabs } from '@/components/showcase-tabs';
import { ThemeDemo } from '@/components/theme-demo';
import { CardPlaceholder, WallPlaceholder } from '@/components/placeholders';
import { listComponents } from '@/lib/components';
import { parseQuestions } from '@/lib/faq';
import { release } from '@/lib/release';
import {
  changelogRoute,
  componentsRoute,
  coreUrl,
  crateUrl,
  docsRoute,
  faqRoute,
  installCommand,
  licenseUrl,
} from '@/lib/site';
import { source } from '@/lib/source';
import { siteGraph } from '@/lib/structured-data';

export const metadata: Metadata = {
  alternates: { canonical: '/', types: { 'text/markdown': '/llms.txt' } },
};

const FEATURED = ['button', 'select', 'dialog', 'field', 'card', 'toggle-group', 'alert', 'slider'];

const THEME_CODE = `// Switch the mode. Every window redraws.
Theme::for_mode(ThemeMode::Dark).apply(cx);

// Or start from a theme and change it.
let mut theme = Theme::light();
theme.radius = px(6.);
theme.colors.primary = rgb(0x1D4ED8).into();
theme.apply(cx);`;

const KEYS = [
  { keys: ['Tab'], action: 'Moves between controls and shows where the focus is' },
  { keys: ['Enter', 'Space'], action: 'Activates the focused control' },
  { keys: ['Up', 'Down'], action: 'Opens a select and moves through its options' },
  { keys: ['Esc'], action: 'Closes a dialog or a list, and gives the focus back' },
];

const DESIGN = [
  {
    title: 'Builders you already know',
    text: 'Create a component with `new`, adjust it with methods and pass it to `.child(...)`, like any GPUI element.',
  },
  {
    title: 'State stays in your view',
    text: 'Your view holds values such as whether a switch is on. The component shows them and reports changes. Only the text fields, such as `Input`, keep their own text and caret.',
  },
  {
    title: 'Nothing else to set up',
    text: 'The Geist font and the Lucide icons are inside the crate. There are no asset folders to copy.',
  },
  {
    title: 'GPUI style methods still work',
    text: 'A button, a card or a dialog takes a width or a margin with the same methods that you use on a `div`.',
  },
];

const FITS = [
  'You are building a native application with GPUI and Rust',
  'You like the look of shadcn/ui and want it outside the browser',
  'You prefer a small API that you can read in full',
];

const MISFITS = [
  'You need tables with thousands of rows, charts or a code editor',
  'You are building a website: use [shadcn/ui](https://ui.shadcn.com) with React',
  `You need an API that never changes: RuxtUI is still at version ${release.version}`,
];

const HOME_QUESTIONS = 6;

const TEXT_LINK = 'inline-flex items-center gap-1.5 text-sm font-medium hover:underline';

async function readQuestions() {
  const page = source.getPages().find(({ url }) => url === faqRoute)!;
  return parseQuestions(await page.data.getText('processed')).slice(0, HOME_QUESTIONS);
}

export default async function HomePage() {
  const components = await listComponents();
  const questions = await readQuestions();
  const featured = FEATURED.flatMap((slug) => components.filter((entry) => entry.slug === slug));

  return (
    <div className="flex flex-1 flex-col">
      <JsonLd data={siteGraph()} />

      <div className="mx-auto flex w-full max-w-6xl flex-col px-4 pt-14 pb-16 sm:pt-20 sm:pb-24">
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <Link
            href={changelogRoute}
            className="mb-6 inline-flex items-center gap-2 rounded-full border bg-fd-muted/50 px-3 py-1 text-xs font-medium text-fd-muted-foreground transition-colors hover:text-fd-foreground focus-visible:ring-2 focus-visible:ring-fd-ring focus-visible:outline-none motion-reduce:transition-none"
          >
            <span>v{release.version}</span>
            <span aria-hidden className="text-fd-border">
              /
            </span>
            <span>GPUI {release.gpui}</span>
            <ArrowRight aria-hidden className="size-3" />
          </Link>
          <h1 className="text-4xl leading-[1.08] font-semibold tracking-[-0.035em] text-balance sm:text-5xl lg:text-[3.5rem]">
            Native UI components for Rust and GPUI
          </h1>
          <p className="mt-5 max-w-xl text-base leading-7 text-pretty text-fd-muted-foreground sm:text-lg">
            Buttons, fields, dialogs and more for desktop apps, with the design of shadcn/ui.
            Keyboard ready, light and dark, open source.
          </p>
          <div className="mt-7 flex flex-col items-center gap-3">
            <div className="flex flex-wrap justify-center gap-2.5">
              <LinkButton href={`${docsRoute}/installation`}>Get started</LinkButton>
              <LinkButton href={componentsRoute} variant="outline">
                View components
              </LinkButton>
            </div>
            <CopyCommand command={installCommand} />
          </div>
        </div>

        <figure className="mx-auto mt-12 w-full max-w-5xl lg:mt-14">
          <div className="overflow-hidden rounded-xl border">
            <div className="flex items-center justify-between gap-4 border-b bg-fd-muted/50 px-4 py-2.5 text-xs text-fd-muted-foreground">
              <div className="flex min-w-0 items-center gap-2">
                <span aria-hidden className="size-2 shrink-0 rounded-full bg-fd-foreground/30" />
                <span className="truncate font-mono">
                  <span className="hidden md:inline">overview.rs</span>
                  <span className="md:hidden">card/composition.rs</span>
                </span>
              </div>
              <a
                href={`${coreUrl}/blob/develop/apps/showcase/src/examples/overview.rs`}
                className="inline-flex shrink-0 items-center gap-1 font-medium underline-offset-4 hover:text-fd-foreground hover:underline focus-visible:ring-2 focus-visible:ring-fd-ring focus-visible:outline-none"
              >
                See its code
                <ArrowUpRight aria-hidden className="size-3.5" />
              </a>
            </div>
            <Preview
              example="overview"
              title="RuxtUI components"
              placeholder={<WallPlaceholder />}
              className="hidden h-[40rem] md:block"
            />
            <Preview
              example="card/composition"
              title="Card with a form"
              placeholder={<CardPlaceholder />}
              start="desktop"
              className="h-[28rem] md:hidden"
            />
          </div>
          <figcaption className="mt-3 px-1 text-sm text-fd-muted-foreground">
            The live preview is the Rust library itself, compiled to WebAssembly and drawn by GPUI.
          </figcaption>
        </figure>
      </div>

      <HomeSection
        id="code"
        title="The code beside what it draws"
        text="Each example is a file of the Showcase application. The site compiles that file for the preview and prints the same one as code, so the two cannot drift apart."
      >
        <ShowcaseTabs />
      </HomeSection>

      <HomeSection
        id="components"
        title={`${components.length} components, one look`}
        text="The sizes, the radius and the neutral palette come from shadcn/ui. A button lines up with the field next to it, and color is kept for things that mean something."
      >
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((component) => (
            <ComponentCard key={component.slug} {...component} />
          ))}
        </ul>
        <Link href={componentsRoute} className={`${TEXT_LINK} mt-6`}>
          See all {components.length} components
          <ArrowRight aria-hidden className="size-4" />
        </Link>
      </HomeSection>

      <HomeSection
        id="theming"
        title="One value holds the whole theme"
        text={
          <p>
            Mode, colors, radius and font live in a single <code>Theme</code>. Change it while the
            app runs and every window follows.
          </p>
        }
      >
        <div className="grid items-start gap-6 lg:grid-cols-2">
          <ThemeDemo />
          <div className="min-w-0">
            <ServerCodeBlock
              lang="rust"
              code={THEME_CODE}
              codeblock={{ className: 'my-0 bg-fd-muted/50 shadow-none', title: 'Theme' }}
            />
            <Link href={`${docsRoute}/theming`} className={`${TEXT_LINK} mt-5`}>
              Read about theming
              <ArrowRight aria-hidden className="size-4" />
            </Link>
          </div>
        </div>
      </HomeSection>

      <HomeSection
        id="accessibility"
        split
        title="Works without a mouse"
        text={
          <>
            <p>
              Controls report their role, name and state to screen readers. Text in both themes
              meets the 4.5:1 contrast of WCAG AA, and a test in the library checks it.
            </p>
            <Link
              href={`${docsRoute}/accessibility`}
              className={`${TEXT_LINK} mt-5 text-fd-foreground`}
            >
              Accessibility and its known limits
              <ArrowRight aria-hidden className="size-4" />
            </Link>
          </>
        }
      >
        <dl className="divide-y border-y">
          {KEYS.map(({ keys, action }) => (
            <div key={action} className="grid gap-2 py-4 sm:grid-cols-[10rem_1fr] sm:items-center">
              <dt className="flex gap-1.5">
                {keys.map((key) => (
                  <kbd
                    key={key}
                    className="rounded-md border bg-fd-muted/50 px-2 py-1 font-sans text-xs font-medium"
                  >
                    {key}
                  </kbd>
                ))}
              </dt>
              <dd className="text-sm leading-6">{action}</dd>
            </div>
          ))}
        </dl>
      </HomeSection>

      <HomeSection
        id="design"
        split
        title="Made for the way GPUI works"
        text="GPUI is the framework behind the Zed editor. It lays out and draws native windows on the GPU, and leaves the controls to you. RuxtUI is that missing layer."
      >
        <dl className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
          {DESIGN.map(({ title, text }) => (
            <div key={title}>
              <dt className="font-medium">{title}</dt>
              <dd className="mt-1.5 text-sm leading-6 text-fd-muted-foreground">
                <InlineMarkdown text={text} />
              </dd>
            </div>
          ))}
        </dl>
      </HomeSection>

      <HomeSection
        id="fit"
        title="Is it the right library for you?"
        text={
          <p>
            RuxtUI {release.version} is a young library. It is tested on Windows and in the browser.
            macOS and Linux are not checked by hand yet.
          </p>
        }
      >
        <div className="grid overflow-hidden rounded-xl border md:grid-cols-2 md:divide-x">
          <div className="p-6">
            <h3 className="font-medium">Use RuxtUI when</h3>
            <ul className="mt-4 flex flex-col gap-3 text-sm leading-6">
              {FITS.map((text) => (
                <li key={text} className="flex gap-3">
                  <Check aria-hidden className="mt-1 size-4 shrink-0" />
                  {text}
                </li>
              ))}
            </ul>
          </div>
          <div className="border-t bg-fd-muted/50 p-6 md:border-t-0">
            <h3 className="font-medium">Look elsewhere when</h3>
            <ul className="mt-4 flex flex-col gap-3 text-sm leading-6 text-fd-muted-foreground">
              {MISFITS.map((text) => (
                <li key={text}>
                  <InlineMarkdown text={text} />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </HomeSection>

      <HomeSection
        id="questions"
        split
        title="Common questions"
        text={
          <Link href={faqRoute} className={`${TEXT_LINK} text-fd-foreground`}>
            Read all questions
            <ArrowRight aria-hidden className="size-4" />
          </Link>
        }
      >
        <div className="divide-y border-y">
          {questions.map(({ question, answer }) => (
            <details key={question} className="group py-4">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-md font-medium transition-colors hover:text-fd-foreground/80 focus-visible:ring-2 focus-visible:ring-fd-ring focus-visible:outline-none motion-reduce:transition-none [&::-webkit-details-marker]:hidden">
                <span>{question}</span>
                <ChevronRight
                  aria-hidden
                  className="size-4 shrink-0 text-fd-muted-foreground transition-transform group-open:rotate-90 motion-reduce:transition-none"
                />
              </summary>
              <p className="mt-3 pr-8 text-sm leading-6 text-fd-muted-foreground">
                <InlineMarkdown text={answer} />
              </p>
            </details>
          ))}
        </div>
      </HomeSection>

      <section aria-labelledby="start" className="border-t">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-center px-4 py-20 text-center">
          <Mascot />
          <h2 id="start" className="mt-8 text-2xl font-semibold tracking-tight sm:text-3xl">
            Open your first window
          </h2>
          <p className="mt-3 max-w-md leading-7 text-fd-muted-foreground">
            The guide has the setup, a complete first program and the command to run it.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-2.5">
            <LinkButton href={`${docsRoute}/installation`}>Install RuxtUI</LinkButton>
            <LinkButton href={coreUrl} variant="outline">
              View on GitHub
            </LinkButton>
          </div>
          <p className="mt-6 text-sm text-fd-muted-foreground">
            <a href={crateUrl} className="underline underline-offset-4 hover:text-fd-foreground">
              ruxtui {release.version} on crates.io
            </a>
            {', '}
            <a href={licenseUrl} className="underline underline-offset-4 hover:text-fd-foreground">
              MIT license
            </a>
          </p>
        </div>
      </section>
    </div>
  );
}
