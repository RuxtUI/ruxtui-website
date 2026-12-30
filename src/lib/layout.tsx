import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';

import { appName, coreUrl, docsRoute } from './site';
import { Logo } from '@/components/logo';

export const baseOptions: BaseLayoutProps = {
  githubUrl: coreUrl,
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
