import type { MetadataRoute } from 'next';

import { absoluteUrl } from '@/lib/site';

/** Named one by one to leave no doubt: search and training by AI assistants are welcome. */
export const AI_CRAWLERS = [
  'GPTBot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'ClaudeBot',
  'Claude-User',
  'Claude-SearchBot',
  'PerplexityBot',
  'Perplexity-User',
  'Google-Extended',
  'Applebot-Extended',
  'CCBot',
];

export default function robots(): MetadataRoute.Robots {
  const access = { allow: '/', disallow: '/api/' };
  return {
    rules: [
      { userAgent: '*', ...access },
      { userAgent: AI_CRAWLERS, ...access },
    ],
    sitemap: absoluteUrl('/sitemap.xml'),
  };
}
