import { plainText } from './markdown';
import type { Question } from './faq';
import { release } from './release';
import {
  absoluteUrl,
  appName,
  coreUrl,
  crateUrl,
  developer,
  licenseUrl,
  organizationUrl,
  summary,
} from './site';

type Thing = Record<string, unknown>;

const organizationId = () => absoluteUrl('/#organization');
const developerId = () => absoluteUrl('/#developer');
const softwareId = () => absoluteUrl('/#software');
const websiteId = () => absoluteUrl('/#website');

const graph = (...things: Thing[]) => ({ '@context': 'https://schema.org', '@graph': things });

const developerThing = () => ({ '@type': 'Person', '@id': developerId(), name: developer });

export function siteGraph() {
  return graph(
    {
      '@type': 'Organization',
      '@id': organizationId(),
      name: appName,
      url: absoluteUrl('/'),
      logo: absoluteUrl('/icons/icon-512x512.png'),
      sameAs: [organizationUrl],
      founder: { '@id': developerId() },
    },
    developerThing(),
    {
      '@type': 'WebSite',
      '@id': websiteId(),
      name: appName,
      url: absoluteUrl('/'),
      inLanguage: 'en',
      publisher: { '@id': organizationId() },
    },
    {
      '@type': 'SoftwareSourceCode',
      '@id': softwareId(),
      name: appName,
      description: summary,
      url: absoluteUrl('/'),
      codeRepository: coreUrl,
      programmingLanguage: 'Rust',
      runtimePlatform: 'GPUI',
      version: release.version,
      license: licenseUrl,
      sameAs: [crateUrl],
      author: { '@id': developerId() },
    },
  );
}

export interface Crumb {
  name: string;
  url: string;
}

interface Article {
  title: string;
  description: string;
  url: string;
  image: string;
  modified: Date | undefined;
  crumbs: Crumb[];
  questions?: Question[];
}

export function articleGraph(article: Article) {
  const url = absoluteUrl(article.url);
  const things: Thing[] = [
    developerThing(),
    {
      '@type': 'TechArticle',
      '@id': `${url}#article`,
      headline: article.title,
      description: article.description,
      url,
      image: absoluteUrl(article.image),
      inLanguage: 'en',
      ...(article.modified && { dateModified: article.modified.toISOString() }),
      about: { '@id': softwareId() },
      isPartOf: { '@id': websiteId() },
      author: { '@id': developerId() },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: article.crumbs.map(({ name, url: path }, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name,
        item: absoluteUrl(path),
      })),
    },
  ];
  if (article.questions) {
    things.push({
      '@type': 'FAQPage',
      '@id': `${url}#faq`,
      mainEntity: article.questions.map(({ question, answer }) => ({
        '@type': 'Question',
        name: question,
        acceptedAnswer: { '@type': 'Answer', text: plainText(answer) },
      })),
    });
  }
  return graph(...things);
}
