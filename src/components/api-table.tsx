import { InlineMarkdown } from './inline-markdown';
import { apiHeading, apiRows } from '@/lib/core';

/** The name stands out from its arguments, so a reader can scan the first column. */
function Signature({ code }: { code: string }) {
  const [, name, rest] = code.match(/^([^(]*?[\w.:]+)((?:[(:,\s].*)?)$/) ?? [, code, ''];
  return (
    <code className="border-0! bg-transparent! p-0! text-[0.8125rem] break-words">
      <span className="font-medium text-fd-foreground">{name}</span>
      <span className="text-fd-muted-foreground">{rest}</span>
    </code>
  );
}

/** Public API of a library item, read from its source code. */
export function ApiTable({ name }: { name: string }) {
  return (
    <div className="not-prose my-4 overflow-hidden rounded-xl border">
      <table className="w-full text-left text-sm max-sm:block" aria-label={`${name} API`}>
        <thead className="border-b bg-fd-muted/50 text-fd-muted-foreground max-sm:sr-only">
          <tr>
            <th scope="col" className="w-1/2 px-4 py-2.5 font-medium">
              {apiHeading(name)}
            </th>
            <th scope="col" className="px-4 py-2.5 font-medium">
              Description
            </th>
          </tr>
        </thead>
        <tbody className="divide-y max-sm:block">
          {apiRows(name).map(({ code, docs }) => (
            <tr key={code} className="max-sm:block max-sm:py-3">
              <td className="px-4 py-3 align-top max-sm:block max-sm:py-0.5">
                <Signature code={code} />
              </td>
              <td className="px-4 py-3 align-top leading-6 text-fd-muted-foreground max-sm:block max-sm:py-0.5">
                <InlineMarkdown text={docs} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
