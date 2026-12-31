import api from '@/generated/api.json';
import examples from '@/generated/examples.json';

export interface ApiMethod {
  name: string;
  params: string[];
  returns: string | null;
  associated: boolean;
  docs: string;
}

export interface ApiMember {
  name: string;
  type: string | null;
  docs: string;
}

export interface ApiItem {
  kind: string;
  docs: string;
  methods: ApiMethod[];
  members: ApiMember[];
  styled: boolean;
  children: boolean;
}

export interface ExampleCode {
  /** Only the components. */
  snippet: string;
  /** The whole file, ready to run. */
  source: string;
}

export interface ApiRow {
  code: string;
  docs: string;
}

export const apiItems: Record<string, ApiItem> = api.items;
const sources: Record<string, ExampleCode> = examples;

export const exampleIds = Object.keys(sources);

export function getExample(id: string): ExampleCode {
  const example = sources[id];
  if (!example)
    throw new Error(`Unknown example "${id}". Run pnpm sync after adding it to the core.`);
  return example;
}

export function getApi(name: string): ApiItem {
  const item = apiItems[name];
  if (!item)
    throw new Error(`Unknown API item "${name}". Run pnpm sync after adding it to the core.`);
  return item;
}

/** Name of the first column of an API table. */
export function apiHeading(name: string): string {
  const { kind, methods, members } = getApi(name);
  if (members.length === 0) return 'Method';
  const member = kind === 'enum' ? 'Variant' : 'Field';
  return methods.length === 0 ? member : `${member} or method`;
}

/** One row per method, variant or field, in the order of the source code. */
export function apiRows(name: string): ApiRow[] {
  const item = getApi(name);
  const rows = item.members.map(({ name: member, type, docs }) => ({
    code: type ? (item.kind === 'enum' ? `${member}(${type})` : `${member}: ${type}`) : member,
    docs,
  }));
  for (const method of item.methods) {
    const prefix = method.associated ? `${name}::` : '.';
    const returns = method.returns && method.returns !== 'Self' ? ` -> ${method.returns}` : '';
    rows.push({
      code: `${prefix}${method.name}(${method.params.join(', ')})${returns}`,
      docs: method.docs,
    });
  }
  if (item.children) {
    rows.push({ code: '.child(element)', docs: 'Adds content. `.children(...)` adds several.' });
  }
  if (item.styled) {
    rows.push({
      code: '.w(...), .p(...) and other style methods',
      docs: 'Every method of the GPUI `Styled` trait works here.',
    });
  }
  return rows;
}
