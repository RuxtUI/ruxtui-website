import Link from 'fumadocs-core/link';
import {
  DocsBody,
  DocsDescription,
  DocsPage,
  DocsTitle,
  MarkdownCopyButton,
  ViewOptionsPopover,
} from 'fumadocs-ui/layouts/notebook/page';
import { ArrowUpRight, FileCode } from 'lucide-react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { Breadcrumbs } from '@/components/breadcrumbs';
import { JsonLd } from '@/components/json-ld';
import { getMDXComponents } from '@/components/mdx';
import { PageMeta, UnreleasedNote } from '@/components/page-notes';
import { parseQuestions } from '@/lib/faq';
import { describePage } from '@/lib/pages';
import { absoluteUrl, appName, changelogRoute, faqRoute, feedRoute } from '@/lib/site';
import { source } from '@/lib/source';
import { articleGraph } from '@/lib/structured-data';

async function findPage(props: PageProps<'/docs/[[...slug]]'>) {
  const { slug } = await props.params;
  return source.getPage(slug) ?? notFound();
}

export default async function Page(props: PageProps<'/docs/[[...slug]]'>) {
  const page = await findPage(props);
  const { body: Content, toc } = await page.data.load();
  const details = await describePage(page);
  const { title, fullTitle, description, fullDescription, crumbs, component } = details;
  const markdownUrl = `${page.url}.md`;
  const questions =
    page.url === faqRoute ? parseQuestions(await page.data.getText('processed')) : undefined;

  return (
    <DocsPage
      toc={toc}
      full={page.data.full}
      breadcrumb={{ enabled: false }}
      className="*:max-w-none"
    >
      <JsonLd
        data={articleGraph({
          ...details,
          title: fullTitle,
          description: fullDescription,
          url: page.url,
          questions,
        })}
      />
      <Breadcrumbs crumbs={crumbs} />
      <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-4">
        <DocsTitle className="text-3xl tracking-tight">{title}</DocsTitle>
        <div className="flex items-center gap-2">
          <MarkdownCopyButton markdownUrl={markdownUrl} />
          <ViewOptionsPopover
            markdownUrl={markdownUrl}
            githubUrl={details.editUrl}
            pageUrl={absoluteUrl(page.url)}
          />
        </div>
      </div>
      <DocsDescription className="mb-0 text-base leading-7 text-pretty">
        {description}
      </DocsDescription>
      {component && (
        <Link
          href={component.sourceUrl}
          className="flex w-fit items-center gap-1.5 rounded-sm text-sm font-medium underline-offset-4 hover:underline focus-visible:ring-2 focus-visible:ring-fd-ring focus-visible:outline-none"
        >
          <FileCode aria-hidden className="size-4" />
          Component source
          <ArrowUpRight aria-hidden className="size-3.5 text-fd-muted-foreground" />
        </Link>
      )}
      {component && !component.released && <UnreleasedNote />}
      <DocsBody className="mt-2">
        <Content components={getMDXComponents()} />
      </DocsBody>
      <PageMeta {...details} released={component?.released} />
    </DocsPage>
  );
}

export function generateStaticParams() {
  return source.generateParams();
}

export async function generateMetadata(props: PageProps<'/docs/[[...slug]]'>): Promise<Metadata> {
  const page = await findPage(props);
  const { fullTitle, fullDescription, image, modified } = await describePage(page);
  return {
    title: fullTitle.includes(appName) ? { absolute: fullTitle } : fullTitle,
    description: fullDescription,
    alternates: {
      canonical: page.url,
      types: {
        'text/markdown': `${page.url}.md`,
        ...(page.url === changelogRoute && { 'application/rss+xml': feedRoute }),
      },
    },
    openGraph: {
      type: 'article',
      siteName: appName,
      title: fullTitle,
      description: fullDescription,
      url: page.url,
      images: { url: image, width: 1200, height: 630, alt: fullTitle },
      modifiedTime: modified?.toISOString(),
    },
  };
}
