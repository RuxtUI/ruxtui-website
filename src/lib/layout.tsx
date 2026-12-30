import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';

import { appName, docsRoute } from './site';
import { Logo } from '@/components/logo';

export const baseOptions: BaseLayoutProps = {
  nav: {
    title: (
      <>
        <Logo />
        <span className="text-lg font-semibold">{appName}</span>
      </>
    ),
  },
};

export const homeLinks: BaseLayoutProps['links'] = [
  { text: 'Docs', url: docsRoute },
  { text: 'Components', url: `${docsRoute}/components/button` },
];
