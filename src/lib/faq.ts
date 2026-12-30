import { plainText } from './markdown';

export interface Question {
  question: string;
  /** Markdown, with one paragraph per line. */
  answer: string;
}

/** Reads the questions of the FAQ page: one heading each, with the answer under it. */
export function parseQuestions(markdown: string): Question[] {
  return markdown
    .split(/^## /m)
    .slice(1)
    .map((section) => {
      const [heading, ...body] = section.trim().split('\n');
      return { question: plainText(heading), answer: body.join('\n').trim() };
    });
}
