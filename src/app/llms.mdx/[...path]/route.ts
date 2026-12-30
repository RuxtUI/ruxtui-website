import { findMarkdownPage, markdownPaths, markdownResponse, pageMarkdown } from '@/lib/llms';

export const revalidate = false;
// other paths are 404s, never cached responses
export const dynamicParams = false;

export async function GET(_req: Request, { params }: RouteContext<'/llms.mdx/[...path]'>) {
  const page = findMarkdownPage((await params).path);
  if (!page) return new Response(null, { status: 404 });
  return markdownResponse(await pageMarkdown(page), page.url);
}

export function generateStaticParams() {
  return markdownPaths();
}
