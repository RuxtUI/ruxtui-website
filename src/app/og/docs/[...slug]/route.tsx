import { notFound } from 'next/navigation';

import { getExample } from '@/lib/core';
import { describePage } from '@/lib/pages';
import { getPageImageUrl } from '@/lib/site';
import { socialImage } from '@/lib/social-image';
import { source } from '@/lib/source';

export const revalidate = false;

export async function GET(_: Request, { params }: RouteContext<'/og/docs/[...slug]'>) {
  const { slug } = await params;
  const page = source.getPage(slug.slice(0, -1)) ?? notFound();
  const { title, description, component } = await describePage(page);
  return socialImage({
    title,
    description,
    code: component?.example && getExample(component.example).snippet,
  });
}

export function generateStaticParams() {
  return source.getPages().map((page) => ({ slug: getPageImageUrl(page).segments }));
}
