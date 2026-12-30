import { Fragment } from 'react';

import { apiRows, icons } from '@/lib/core';

function InlineCode({ text }: { text: string }) {
  return text
    .split('`')
    .map((part, index) =>
      index % 2 ? <code key={index}>{part}</code> : <Fragment key={index}>{part}</Fragment>,
    );
}

/** Public API of a library item, read from its source code. */
export function ApiTable({ name }: { name: string }) {
  return (
    <div
      className="my-4 overflow-x-auto rounded-lg border"
      tabIndex={0}
      role="region"
      aria-label={`${name} API`}
    >
      <table className="my-0! w-full min-w-140 border-0! text-sm">
        <thead>
          <tr>
            <th scope="col">Item</th>
            <th scope="col">Description</th>
          </tr>
        </thead>
        <tbody>
          {apiRows(name).map(({ code, docs }) => (
            <tr key={code}>
              <td className="w-1/2 align-top font-mono text-[0.8125rem] break-words">{code}</td>
              <td className="align-top">
                <InlineCode text={docs} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** Names of the bundled icons. */
export function IconList() {
  return (
    <ul className="grid grid-cols-2 gap-x-4 sm:grid-cols-3">
      {icons.map(({ name }) => (
        <li key={name}>
          <code>{name}</code>
        </li>
      ))}
    </ul>
  );
}
