import { createMDX } from 'fumadocs-mdx/next';

const withMDX = createMDX();

/** @type {import('next').NextConfig} */
const config = {
  reactStrictMode: true,
  async redirects() {
    return [{ source: '/docs/comparison', destination: '/docs/faq', permanent: true }];
  },
  async rewrites() {
    return [
      { source: '/docs.md', destination: '/llms.mdx/docs.md' },
      { source: '/docs/:path*.md', destination: '/llms.mdx/docs/:path*.md' },
    ];
  },
  async headers() {
    return [
      {
        source: '/showcase/:file*',
        // Preview pages request these files with a version in the query.
        has: [{ type: 'query', key: 'v' }],
        headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }],
      },
    ];
  },
};

export default withMDX(config);
