import { expect, test } from 'vitest';

import { cleanDocs, parseIcons, parseRustApi } from '../scripts/lib/rust-api.mjs';

const SOURCE = `use gpui::App;

/// Look of a [\`Toggle\`].
#[derive(Clone)]
pub enum Look {
    /// Filled.
    #[default]
    Solid,
    /// Custom width.
    Wide(u8),
}

/// A toggle.
///
/// \`\`\`
/// Toggle::new("a");
/// \`\`\`
pub struct Toggle {
    /// Shown text.
    pub label: String,
    hidden: bool,
}

impl Toggle {
    /// Creates it.
    pub fn new(
        id: impl Into<String>,
        handler: impl Fn(&bool, &mut App) -> bool + 'static,
    ) -> Self {
        todo!()
    }

    /// Changes the [look](Look).
    pub fn look(mut self, look: Look) -> Self {
        self
    }

    /// Redraws.
    pub fn redraw(&self) {}

    pub(crate) fn secret(&self) {}
}

impl Styled for Toggle {
    fn style(&mut self) {}
}

pub(crate) struct Hidden;

#[cfg(test)]
mod tests {
    pub struct Fake {
    }
}
`;

test('reads documented items and skips private ones', () => {
  const api = parseRustApi(SOURCE);
  expect(Object.keys(api)).toEqual(['Look', 'Toggle']);
  expect(api.Look.docs).toBe('Look of a `Toggle`.');
  expect(api.Look.members).toEqual([
    { name: 'Solid', type: null, docs: 'Filled.' },
    { name: 'Wide', type: 'u8', docs: 'Custom width.' },
  ]);
  expect(api.Toggle.docs).toBe('A toggle.');
  expect(api.Toggle.members.map((member: { name: string }) => member.name)).toEqual(['label']);
  expect(api.Toggle).toMatchObject({ styled: true, children: false });
});

test('splits signatures without breaking nested types', () => {
  const [create, look, redraw] = parseRustApi(SOURCE).Toggle.methods;
  expect(create).toMatchObject({
    params: ['id: impl Into<String>', "handler: impl Fn(&bool, &mut App) -> bool + 'static"],
    returns: 'Self',
    associated: true,
  });
  expect(look).toMatchObject({ params: ['look: Look'], associated: false });
  expect(redraw).toMatchObject({ params: [], returns: null, docs: 'Redraws.' });
});

test('cleans rustdoc and reads the icon table', () => {
  expect(cleanDocs(['See [`A`](Self::a)', 'and `b`.', '', 'More.'])).toBe(
    'See `A` and `b`.\n\nMore.',
  );
  expect(parseIcons('lucide! {\n    ArrowUp "arrow-up" r#"<path d="m5 12" />"#;\n}')).toEqual([
    { constant: 'ArrowUp', name: 'arrow-up', shapes: '<path d="m5 12" />' },
  ]);
});
