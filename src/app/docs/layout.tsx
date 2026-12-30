import { DocsLayout } from 'fumadocs-ui/layouts/notebook';

import { baseOptions, menuLinks } from '@/lib/layout';
import { source } from '@/lib/source';

export default function Layout({ children }: LayoutProps<'/docs'>) {
  return (
    <DocsLayout
      {...baseOptions}
      nav={{ ...baseOptions.nav, mode: 'top' }}
      links={menuLinks}
      sidebar={{ collapsible: false }}
      tree={source.getPageTree()}
    >
      {children}
    </DocsLayout>
  );
}
