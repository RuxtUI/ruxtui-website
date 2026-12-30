import { HomeLayout } from 'fumadocs-ui/layouts/home';

import { baseOptions, homeLinks } from '@/lib/layout';

export default function Layout({ children }: LayoutProps<'/'>) {
  return (
    <HomeLayout {...baseOptions} links={homeLinks}>
      {children}
    </HomeLayout>
  );
}
