---
title: Changelog
seoTitle: RuxtUI changelog
description: What each version of RuxtUI adds, changes and fixes, and what comes in the next one.
---

## 0.4.1 - 2026-12-31

### Added

- SelectionArea, texts that the user selects and copies as one, with the pointer or the keyboard. It reaches the text of Heading, Paragraph, TextList, Code, Markdown, CodeBlock, Table, Card, Alert, Bubble and DescriptionList.
- SelectableText, a single text that the user selects and copies.
- AppMenubar, the menus of the application described once: the ones of the system on macOS, and a Menubar elsewhere.
- The module `actions`, with the actions of the text fields, such as Copy and Undo, for the menus and the buttons of an application.

### Fixed

- Input, Textarea and Code Editor no longer keep selecting with the pointer after a quick click, such as a tap on a touchpad.

## 0.4.0 - 2026-12-31

### Added

- Code Editor, a field to write code with line numbers, indentation and the colors of any highlighter.
- Dock, panels that the user drags between groups, splits and resizes.
- Form, a whole form from a list of fields, which checks the values and shows the errors.
- Data Table: cells that the user edits, in columns marked as `editable`, with `on_edit` and `edit_text`.
- Diff, the lines that changed between two versions of a text.
- Code Block, code to read and copy, with line numbers and the colors of any highlighter.
- Property Grid, the properties of what is selected, in groups that open and close.
- Grid Layout, panels that the user moves and resizes, as in a dashboard.
- Nav Stack, pages that open one over the other, with a button that goes back.
- A skill that teaches AI assistants to build interfaces with RuxtUI, in `skills/ruxtui`.
- Markdown, which shows CommonMark text with tables and task lists.
- Notification Center, a list of what happened, where the user opens, dismisses and marks as read.
- Settings, a screen with the settings of an application, in pages that the user can search.
- `hide_label` in Switch and Checkbox, for when a text next to them already says what they are.
- Sortable, a list that the user puts in order by dragging or with the keyboard.
- Trace, what a longer work did, step by step.
- Questionnaire, short questions that show one at a time.
- Prompt Input, a field for a message with its files and a button that sends or stops.
- Attachment, a file that goes with a message, and Dropzone, an area that takes files.
- Chart, with bars, lines and areas, and Pie Chart.
- The theme colors `charts`, for the series of a chart.
- Desktop Notification, a notice from the system with its answers.
- Tool Window, a small window with tools that belongs to another one.
- Find Bar, which searches the content of the window, and `find_matches` to search a text.
- Message and Bubble, for conversations.
- Message Scroller, a conversation that stays at its end while messages arrive.
- File Field, for the path of a file or of a folder, from the dialog of the system or dropped on the field.
- Shimmer, a text with a light that passes over it while something goes on.
- Marker, a quiet note between messages or between the entries of a history.
- The theme colors `info`, `success` and `warning`, and the variants of the same name in Badge and Alert.
- InputOtp, a field for a code of a fixed length, in slots, that takes a pasted code at once.
- TimeField, a field for a time of the day, edited one part at a time, with 24 or 12 hours and optional seconds. It comes with `Time`.
- ChipGroup, short entries that the user can remove, with one Tab stop.
- NavigationMenu, a row with the main places of an application, which open panels with links.
- Drawer, a panel that comes from the bottom of the window and that the user can drag down to close.
- Carousel, a row of slides that shows one or a few at a time.
- Heading, Paragraph, TextList and Code, the typography of a page.
- `Theme::mono_font_family`, the font of code. Geist Mono now comes with the library.
- ColorPicker, a field that picks a color with the pointer, the keyboard, its hex code or a ready color, with an optional opacity.
- Autocomplete, a list of suggestions for an Input that opens while the user types and still accepts any text.
- Status, a colored dot with the name of the state of a person, a device or a service.
- Image, a picture that keeps its proportion while it loads and shows its description when it fails.

### Changed

- Toast shows the icon of a success in green, of a warning in amber and of an information in blue.
- `ThemeColors` has more fields, `info`, `success`, `warning` and `charts`, and `Theme` has `mono_font_family`. Code that writes every field has to set them. Code that starts from `Theme::light` or `Theme::dark` does not change.

## 0.3.0 - 2026-12-30

### Added

- Toolbar, the main actions of a window, which moves what does not fit to a menu.
- Menubar, the File, Edit and View menus of a desktop window, which Alt and F10 reach on Windows and Linux.
- Sidebar, the navigation column of an application, which collapses to icons.
- DocumentTabs, the tabs of open documents, which close, scroll, stay pinned and move by dragging or with the keyboard.
- TitleBar, which replaces the title bar of the system and holds an icon, a title and controls. `TitleBar::window_options` opens a window for it.
- WindowFrame, which draws the corners, the border, the shadow and the resize edges of a window without the frame of the desktop, on Linux.
- StatusBar, the thin bar at the bottom of a window, with plain or clickable items at both ends.
- VirtualList, a list of rows of the same height that only draws the ones on screen, with `VirtualListHandle` to scroll it.
- ShortcutInput, a field that records a keyboard shortcut and gives it as the text of a key binding, without running the bindings of the application.
- Tree, a hierarchy that opens and closes, with keyboard navigation, type-ahead, children loaded on demand and only the rows on screen drawn.
- ListBox, a list to select one or several items from, with sections, search and type-ahead.
- DataTable, a table that only draws the rows on screen, with sorting and selection kept by the caller and columns that resize, and `TableCell::label` to name a cell for screen readers.

### Changed

- The license is now Apache 2.0. Versions up to 0.2.0 stay under the MIT license.

### Fixed

- Card, Dialog, menus and the command palette draw their outline with the `border` color of the theme, instead of a fixed share of the text color.
- Input and Textarea take the shortcuts of the user's system at run time, so in the browser on a Mac they use Command instead of Ctrl.

## 0.2.0 - 2026-12-30

### Added

- Every current Lucide icon, 2,212 in total. An application only includes the ones it uses.
- `IconName::name`, the name of an icon in Lucide.
- Alert, a message that stays on the page.
- Avatar, a picture with initials as the fallback.
- EmptyState, for pages and lists without content.
- Kbd, which names the keys of a shortcut like the user's system does.
- Progress, a bar from 0 to 100.
- Skeleton, a placeholder for content that is loading.
- Spinner, for work of unknown length.
- `Button::loading`, which shows a spinner and ignores clicks.
- RadioGroup, which picks one option and shows all of them.
- Toggle, a button that stays pressed.
- ToggleGroup, a row of toggles with arrow key navigation.
- ButtonGroup, related buttons joined in one row.
- Slider, which picks a number by dragging or with the arrows.
- Field, a control with its label, help text and error message.
- Link, text that opens an address or a screen.
- Breadcrumb, the path to the current page.
- Pagination, which hides the pages far from the current one.
- Tabs, panels that share the same place.
- Collapsible, a section that opens and closes.
- Accordion, a column of collapsible sections.
- GroupBox, an outlined box with a title.
- DescriptionList, names and values in rows.
- Table, rows of data under named columns.
- Item, a row with a title, a description and actions.
- CopyButton, which copies a text and confirms it.
- Calendar, which picks a date or a range of dates, with `Date`, a day without time or time zone.
- ScrollArea, a container with thin scrollbars, for one direction or both.
- Moving focus with the keyboard scrolls a ScrollArea just enough to show the control.
- Popover, content that opens next to a button, with `Side` and `Align` to place it.
- AlertDialog, a question that only its two buttons or Escape can close.
- Undo and redo in Input.
- Textarea, a text field with several lines that grows with its text.
- NumberInput, which takes a number by typing, with the arrows or with its buttons.
- InputGroup, which puts icons, text, keys and buttons inside the outline of an Input.
- LiveRegion, text that screen readers announce when it changes.
- Toast, a short notice that leaves by itself. `app_root` shows it in the corner of the window.
- Rating, a score shown as stars that the user can pick or only read.
- DatePicker, a field that opens a Calendar to pick a date or a range of dates.
- Sheet, a panel that slides in from an edge of the window.
- Stepper, the steps of a process, in a row or a column.
- HoverCard, a preview that opens when the pointer rests on a link or the link gets keyboard focus.
- DropdownMenu, a menu of actions that opens from a button, with `MenuList` and `MenuEntry` for its items: icons, shortcuts, checkboxes, radio items, groups and submenus.
- DropdownButton, a main action joined to a second button that opens a menu of related actions.
- ContextMenu, a menu of actions that opens with a right click on any content, or with Shift+F10 or the Menu key from a control in it.
- Resizable, panels side by side or stacked whose sizes change by dragging or with the keyboard.
- Combobox, a select with a search, for one option or several.
- CommandPalette, a search field over a list of actions, with `CommandItem` for each one, and CommandDialog, which opens it over the page.

### Changed

- `IconName` is a struct with one constant per icon, no longer an enum. `IconName::GitBranch` is written the same way, but a `match` on it now needs a `_` arm.
- Dialog fades out when it closes. `App::set_reduce_motion` turns the animation off.

### Fixed

- Screen readers announce the description of a Dialog.
- Screen readers announce the highlighted option of an open Select.

## 0.1.0 - 2026-12-29

First version: Badge, Button, Card, Checkbox, Dialog, Icon, Input, Label, Select, Separator, Switch and Tooltip, with light and dark themes.
