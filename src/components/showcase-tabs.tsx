import { FullCode } from './full-code';
import { ShowcasePanel } from './showcase-panel';
import { getExample } from '@/lib/core';
import { componentsRoute } from '@/lib/site';

export const TAB_EXAMPLES = [
  { label: 'Button', id: 'button/loading' },
  { label: 'Card', id: 'card/composition' },
  { label: 'Select', id: 'select/basic' },
  { label: 'Dialog', id: 'dialog/confirmation' },
];

/** Examples of the Showcase, each with the code that draws it. */
export function ShowcaseTabs() {
  return (
    <ShowcasePanel
      items={TAB_EXAMPLES.map(({ id, label }) => ({
        id,
        label,
        url: `${componentsRoute}/${id.split('/')[0]}`,
        code: <FullCode code={getExample(id).snippet} />,
      }))}
    />
  );
}
