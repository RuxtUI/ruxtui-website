import {
  DocsBody,
  DocsDescription,
  DocsPage,
  DocsTitle,
  MarkdownCopyButton,
} from 'fumadocs-ui/layouts/docs/page';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { getMDXComponents } from '@/components/mdx';
import { getPageImageUrl } from '@/lib/site';
import { source } from '@/lib/source';

async function findPage(props: PageProps<'/docs/[[...slug]]'>) {
  const { slug } = await props.params;
  return source.getPage(slug) ?? notFound();
}

export default async function Page(props: PageProps<'/docs/[[...slug]]'>) {
  const page = await findPage(props);
  const { body: Content, toc } = await page.data.load();
  const markdownUrl = `${page.url}.md`;

  return (
    <DocsPage toc={toc}>
      <DocsTitle>{page.data.title}</DocsTitle>
      <DocsDescription className="mb-0">{page.data.description}</DocsDescription>
      <div className="flex items-center gap-4 border-b pb-6 text-sm">
        <MarkdownCopyButton markdownUrl={markdownUrl} />
        <a
          href={markdownUrl}
          className="text-fd-muted-foreground underline-offset-4 hover:text-fd-foreground hover:underline"
        >
          View as Markdown
        </a>
      </div>
      <DocsBody>
        <Content components={getMDXComponents()} />
      </DocsBody>
    </DocsPage>
  );
}

export function generateStaticParams() {
  return source.generateParams();
}

export async function generateMetadata(props: PageProps<'/docs/[[...slug]]'>): Promise<Metadata> {
  const page = await findPage(props);
  const { title, description } = page.data;
  return {
    title,
    description,
    alternates: { canonical: page.url, types: { 'text/markdown': `${page.url}.md` } },
    openGraph: { title, description, url: page.url, images: getPageImageUrl(page).url },
  };
}
