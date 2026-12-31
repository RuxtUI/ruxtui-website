const OPEN = '([{';
const CLOSE = ')]}';
/** A line of text about the state, such as the last action. */
const TEXT = /^self\.\w+\s*\.map\(\|\w+\| format!/;
const LAYOUT = /^(div|centered)\(\)/;

/** Index after the bracket that closes the one at `start`. Skips strings. */
function skipBrackets(code, start) {
  let depth = 0;
  for (let index = start; index < code.length; index += 1) {
    const char = code[index];
    if (char === '"') {
      index += 1;
      while (index < code.length && code[index] !== '"') index += code[index] === '\\' ? 2 : 1;
    } else if (OPEN.includes(char)) {
      depth += 1;
    } else if (CLOSE.includes(char)) {
      depth -= 1;
      if (depth === 0) return index + 1;
    }
  }
  return code.length;
}

/** Splits at `separator`, outside brackets and strings. */
function splitTop(code, separator) {
  const parts = [];
  let start = 0;
  let index = 0;
  while (index < code.length) {
    if (code[index] === '"' || OPEN.includes(code[index])) {
      index = code[index] === '"' ? skipString(code, index) : skipBrackets(code, index);
    } else if (code[index] === separator) {
      parts.push(code.slice(start, index));
      index += 1;
      start = index;
    } else {
      index += 1;
    }
  }
  return [...parts, code.slice(start)];
}

function skipString(code, start) {
  let index = start + 1;
  while (index < code.length && code[index] !== '"') index += code[index] === '\\' ? 2 : 1;
  return index + 1;
}

/** Moves code to the left margin. The first line may already be there. */
function dedent(code) {
  const [first, ...rest] = code.split('\n');
  const indents = rest.filter((line) => line.trim()).map((line) => line.search(/\S/));
  if (first.startsWith(' ')) indents.push(first.search(/\S/));
  // A method chain sits one level deeper than its first line.
  const chained = !first.startsWith(' ') && rest.find((line) => line.trim())?.trim()[0] === '.';
  const indent = Math.max(0, Math.min(...indents, Infinity) - (chained ? 4 : 0));
  const cut = Number.isFinite(indent) ? indent : 0;
  return [first.trimStart(), ...rest.map((line) => line.slice(cut))].join('\n').trimEnd();
}

/** The components inside layout elements, which only arrange the example. */
function unwrap(expression) {
  const code = expression.trim();
  if (!LAYOUT.test(code)) return code ? [dedent(code)] : [];
  const found = [];
  for (const { index, 0: call } of code.matchAll(/\.(child|children)\(/g)) {
    const open = index + call.length - 1;
    // Calls inside another child are handled when that child is unwrapped.
    if (depthAt(code, index) !== 0) continue;
    const inside = code.slice(open + 1, skipBrackets(code, open) - 1).trim();
    const list = inside.startsWith('[') && inside.endsWith(']');
    const items = list ? splitTop(inside.slice(1, -1), ',') : [inside.replace(/,$/, '')];
    found.push(...items.flatMap(unwrap));
  }
  return found;
}

function depthAt(code, position) {
  let index = 0;
  while (index < position) {
    if (code[index] === '"') index = skipString(code, index);
    else if (OPEN.includes(code[index])) {
      index = skipBrackets(code, index);
      if (index > position) return 1;
    } else index += 1;
  }
  return 0;
}

/** The statements of a function and its result. */
function readBody(source, start) {
  const open = source.indexOf('{', start);
  const statements = splitTop(source.slice(open + 1, skipBrackets(source, open) - 1), ';');
  const result = statements.pop();
  return { result, statements: statements.map((code) => `${dedent(code.replace(/^\n+/, ''))};`) };
}

/** Leaves out statements that only served the parts that are not shown. */
function keepUsed(statements, components) {
  return statements.reduceRight((kept, statement) => {
    const names = statement.match(/^let ([^=]+?) =/)?.[1].match(/\w+/g) ?? [];
    const shown = kept.join('\n');
    return names.some((name) => new RegExp(`\\b${name}\\b`).test(shown))
      ? [statement, ...kept]
      : kept;
  }, components);
}

/** What an example teaches: its components, without the view around them. */
export function snippet(source) {
  const render = source.lastIndexOf('fn render(');
  if (render === -1) return source.trim();
  const { result, statements } = readBody(source, source.indexOf('-> impl IntoElement', render));
  const elements = unwrap(result);
  const components = elements.filter(
    (code) => /^(\w+(::|\()|[A-Z])/.test(code) || (/\.map\(/.test(code) && !TEXT.test(code)),
  );
  // Without components in the layout, they are in the variables that it shows.
  const shown = components.length > 0 ? components : elements.filter((code) => /^\w+$/.test(code));
  const parts = keepUsed(statements, [...new Set(shown)]).filter((part) => !/^\w+$/.test(part));

  // A view that keeps its component, such as an input, creates it in `new`.
  const create = source.search(/pub fn new\(cx/);
  const kept = elements.flatMap((code) => code.match(/^self\.(\w+)\.clone\(\)$/)?.[1] ?? []);
  if (create !== -1 && kept.length > 0) {
    const created = readBody(source, source.indexOf('-> Self', create));
    const fields = splitTop(created.result.trim().replace(/^Self \{|\}$/g, ''), ',')
      .map((field) => field.trim().match(/^(\w+): (cx\.new[\s\S]+)$/))
      .filter((field) => field && kept.includes(field[1]))
      .map(([, name, value]) => dedent(`let ${name} = ${value};`));
    parts.unshift(...created.statements, ...fields);
  }
  if (parts.length === 0) return source.trim();
  return parts.reduce((text, part, index) => {
    const compact = !part.includes('\n') && !parts[index - 1].includes('\n');
    return `${text}${compact ? '\n' : '\n\n'}${part}`;
  });
}
