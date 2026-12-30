import { DocsLayout } from 'fumadocs-ui/layouts/notebook';

import { Footer } from '@/components/footer';
import { baseOptions } from '@/lib/layout';
import { source } from '@/lib/source';

export default function Layout({ children }: LayoutProps<'/docs'>) {
  return (
    <>
      <DocsLayout
        {...baseOptions}
        nav={{ ...baseOptions.nav, mode: 'top' }}
        sidebar={{ collapsible: false }}
        tree={source.getPageTree()}
        containerProps={{ className: '[--fd-layout-width:100%]' }}
      >
        {children}
      </DocsLayout>
      <Footer />
    </>
  );
}
