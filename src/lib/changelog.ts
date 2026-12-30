import { plainText } from './markdown';
import { absoluteUrl, appName, changelogRoute, feedRoute } from './site';

export interface Release {
  version: string;
  date: string;
  notes: string;
}

/** The published versions in a changelog, which are the ones with a date. */
export function parseReleases(changelog: string): Release[] {
  return changelog
    .split(/^## /m)
    .slice(1)
    .flatMap((section) => {
      const heading = section.match(/^(\d+\.\d+\.\d+\S*) - (\d{4}-\d{2}-\d{2}).*\n/);
      if (!heading) return [];
      const [line, version, date] = heading;
      return { version, date, notes: section.slice(line.length).trim() };
    });
}

const escapeXml = (text: string) =>
  text.replace(/[&<>"]/g, (character) => `&#${character.charCodeAt(0)};`);

export function releaseFeed(releases: Release[]): string {
  const page = absoluteUrl(changelogRoute);
  const items = releases.map(
    ({ version, date, notes }) => `    <item>
      <title>${appName} ${version}</title>
      <link>${page}</link>
      <guid isPermaLink="false">ruxtui-${version}</guid>
      <pubDate>${new Date(date).toUTCString()}</pubDate>
      <description>${escapeXml(plainText(notes))}</description>
    </item>`,
  );
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${appName} releases</title>
    <link>${page}</link>
    <atom:link href="${absoluteUrl(feedRoute)}" rel="self" type="application/rss+xml" />
    <description>New versions of ${appName}.</description>
    <language>en</language>
${items.join('\n')}
  </channel>
</rss>
`;
}
