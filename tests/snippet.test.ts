import { expect, test } from 'vitest';

import { snippet } from '../scripts/lib/snippet.mjs';
import examples from '@/generated/examples.json';

const view = (body: string, create = '') => `use gpui::div;

impl Example {${create}}

impl Render for Example {
    fn render(&mut self, _: &mut Window, cx: &mut Context<Self>) -> impl IntoElement {
${body}
    }
}
`;

test('shows the components without the layout around them', () => {
  const body = `        let unused = 1;
        let icon = IconName::Check;
        div()
            .flex()
            .child("A title, with (a bracket")
            .child(div().children([
                Badge::new("One, \\"quoted\\"").icon(icon),
                Badge::new("Two")
                    .variant(BadgeVariant::Outline),
            ]))`;
  expect(snippet(view(body))).toBe(`let icon = IconName::Check;
Badge::new("One, \\"quoted\\"").icon(icon)

Badge::new("Two")
    .variant(BadgeVariant::Outline)`);
});

test('shows how to create a component that the view keeps', () => {
  const inline = `
    pub fn new(cx: &mut Context<Self>) -> Self {
        Self {
            name: cx.new(|cx| Input::new("Name", cx)),
            saved: false,
        }
    }
`;
  expect(snippet(view('        div().child(self.name.clone())', inline))).toBe(
    'let name = cx.new(|cx| Input::new("Name", cx));',
  );
});

test('keeps a file without a view as it is', () => {
  expect(snippet('fn main() {}\n')).toBe('fn main() {}');
});

test('gives every example of the library a short snippet', () => {
  for (const [id, { snippet: code, source }] of Object.entries(examples)) {
    expect(code, id).not.toBe('');
    expect(code, id).not.toMatch(/impl Render|^use |^undefined/m);
    expect(code.length, id).toBeLessThan(source.length);
  }
});
