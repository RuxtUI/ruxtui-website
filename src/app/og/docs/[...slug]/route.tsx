import { generateOGImage } from 'fumadocs-ui/og';
import { notFound } from 'next/navigation';

import { publicImage } from '@/lib/images';
import { appName, getPageImageUrl } from '@/lib/site';
import { source } from '@/lib/source';

export const revalidate = false;

export async function GET(_: Request, { params }: RouteContext<'/og/docs/[...slug]'>) {
  const { slug } = await params;
  const page = source.getPage(slug.slice(0, -1)) ?? notFound();
  return generateOGImage({
    title: page.data.title,
    description: page.data.description,
    site: appName,
    icon: (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={await publicImage('images/logo-with-background.png')}
        alt=""
        width={72}
        height={72}
      />
    ),
    primaryColor: 'rgba(255,255,255,0.08)',
    primaryTextColor: '#fafafa',
  });
}

export function generateStaticParams() {
  return source.getPages().map((page) => ({ slug: getPageImageUrl(page).segments }));
}
