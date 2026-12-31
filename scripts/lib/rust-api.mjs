const ITEM = /^pub (enum|struct) (\w+)/;
const IMPL = /^impl(?:<[^>]*>)? (\w+)(?:<[^>]*>)? \{$/;
const TRAIT_IMPL = /^impl (Styled|ParentElement) for (\w+)/;

/** Turns rustdoc into plain Markdown: no code samples and no intra-doc links. */
export function cleanDocs(lines) {
  return lines
    .join('\n')
    .replace(/```[\s\S]*?(```|$)/g, '')
    .replace(/\[(`[^`]+`)\](\([^)]*\))?/g, '$1')
    .split(/\n\s*\n/)
    .map((paragraph) => paragraph.replace(/\s+/g, ' ').trim())
    .filter(Boolean)
    .join('\n\n');
}

function splitParams(text) {
  const params = [];
  let depth = 0;
  let current = '';
  for (const [index, char] of [...text].entries()) {
    if ('(<['.includes(char)) depth += 1;
    if (')>]'.includes(char) && text[index - 1] !== '-') depth -= 1;
    if (char === ',' && depth === 0) {
      params.push(current);
      current = '';
    } else {
      current += char;
    }
  }
  return [...params, current].map((param) => param.trim()).filter(Boolean);
}

/** Splits `pub fn name(params) -> Returns {`, already joined on one line. */
export function parseSignature(signature) {
  const name = signature.match(/fn (\w+)/)[1];
  const open = signature.indexOf('(');
  let close = open;
  for (let depth = 0; close < signature.length; close += 1) {
    if (signature[close] === '(') depth += 1;
    if (signature[close] === ')') depth -= 1;
    if (depth === 0) break;
  }
  const all = splitParams(signature.slice(open + 1, close));
  const params = all.filter((param) => !/^(&?(mut )?self)$/.test(param));
  const returns = signature.slice(close + 1).match(/->\s*(.+?)\s*\{?\}?$/)?.[1] ?? null;
  return { name, params, returns, associated: params.length === all.length };
}

/**
 * Reads the documented public API of a rustfmt-formatted source file. Relies on
 * rustfmt's indentation: items start at column 0 and members at column 4.
 */
export function parseRustApi(source) {
  const lines = source.replace(/\r\n/g, '\n').split('\n');
  const items = {};
  let docs = [];
  let scope = null;

  const item = (name) =>
    (items[name] ??= { docs: '', methods: [], members: [], styled: false, children: false });
  const takeDocs = () => {
    const text = cleanDocs(docs);
    docs = [];
    return text;
  };

  for (let index = 0; index < lines.length; index += 1) {
    const line = lines[index];
    if (line === '#[cfg(test)]') break;

    const doc = line.match(/^ {0,4}\/\/\/ ?(.*)$/);
    if (doc) {
      docs.push(doc[1]);
      continue;
    }
    if (/^\s*#\[/.test(line)) continue;

    const declaration = line.match(ITEM);
    if (declaration) {
      const [, kind, name] = declaration;
      Object.assign(item(name), { kind, docs: takeDocs() });
      scope = line.endsWith('{') ? { kind, name } : null;
      continue;
    }

    const implementation = line.match(IMPL);
    if (implementation) {
      scope = { kind: 'impl', name: implementation[1] };
      docs = [];
      continue;
    }

    const traitImplementation = line.match(TRAIT_IMPL);
    if (traitImplementation) {
      const [, trait, name] = traitImplementation;
      item(name)[trait === 'Styled' ? 'styled' : 'children'] = true;
    }

    if (line === '}') scope = null;
    if (scope?.kind === 'impl' && /^ {4}pub (const )?fn /.test(line)) {
      let signature = line.trim();
      while (!/\{\}?$/.test(signature)) signature += ` ${lines[(index += 1)].trim()}`;
      signature = signature.replace(/\( /g, '(').replace(/,? \)/g, ')');
      item(scope.name).methods.push({ ...parseSignature(signature), docs: takeDocs() });
    } else if (scope?.kind === 'enum' || scope?.kind === 'struct') {
      const member =
        scope.kind === 'enum'
          ? line.match(/^ {4}(\w+)(?:\((.+)\))?,$/)
          : line.match(/^ {4}pub (\w+): (.+),$/);
      if (member) {
        item(scope.name).members.push({
          name: member[1],
          type: member[2] ?? null,
          docs: takeDocs(),
        });
      }
    }
    docs = [];
  }

  const isPublic = ([, value]) => value.kind;
  return Object.fromEntries(Object.entries(items).filter(isPublic));
}

/** Icons come from a macro table: `GitBranch "git-branch" r#"<path />"#;`. */
export function parseIcons(source) {
  return [...source.matchAll(/^ {4}(\w+) "([\w-]+)" r#"(.*)"#;\r?$/gm)].map(
    ([, constant, name, shapes]) => ({ constant, name, shapes }),
  );
}

/** A color of `theme.rs` written as CSS: `hex(0xFFFFFF)` or `white().opacity(0.10)`. */
function cssColor(value) {
  const hex = value.match(/^hex\(0x([0-9a-f]{6})\)$/i);
  if (hex) return `#${hex[1].toLowerCase()}`;
  const white = value.match(/^white\(\)\.opacity\(([\d.]+)\)$/);
  if (white) return `rgb(255 255 255 / ${Math.round(Number(white[1]) * 100)}%)`;
  throw new Error(`Unknown color in theme.rs: ${value}`);
}

/** The palettes of `Theme::light` and `Theme::dark`, as CSS colors. Leaves out the list for charts. */
export function parseThemeColors(source) {
  const text = source.replace(/\r\n/g, '\n');
  const palette = (mode) => {
    const start = text.indexOf(`pub fn ${mode}() -> Self {`);
    if (start === -1) throw new Error(`theme.rs has no Theme::${mode}.`);
    const body = text.slice(start, text.indexOf('\n    }\n', start));
    return Object.fromEntries(
      [...body.matchAll(/^ {16}(\w+): ([^[].*),$/gm)].map(([, name, value]) => [
        name,
        cssColor(value),
      ]),
    );
  };
  return { light: palette('light'), dark: palette('dark') };
}
