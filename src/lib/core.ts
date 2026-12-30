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

export interface ApiRow {
  code: string;
  docs: string;
}

const items: Record<string, ApiItem> = api.items;
const sources: Record<string, string> = examples;

export const icons = api.icons;
export const exampleIds = Object.keys(sources);

export function getExample(id: string): string {
  const source = sources[id];
  if (!source)
    throw new Error(`Unknown example "${id}". Run pnpm sync after adding it to the core.`);
  return source;
}

export function getApi(name: string): ApiItem {
  const item = items[name];
  if (!item)
    throw new Error(`Unknown API item "${name}". Run pnpm sync after adding it to the core.`);
  return item;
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
