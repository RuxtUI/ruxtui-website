import { HomeLayout } from 'fumadocs-ui/layouts/home';

import { Footer } from '@/components/footer';
import { baseOptions, menuLinks } from '@/lib/layout';

export default function Layout({ children }: LayoutProps<'/'>) {
  return (
    <HomeLayout {...baseOptions} links={menuLinks} className="[--fd-layout-width:100%]">
      {children}
      <Footer />
    </HomeLayout>
  );
}
