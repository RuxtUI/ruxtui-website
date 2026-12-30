---
title: Changelog
seoTitle: RuxtUI changelog
description: What each version of RuxtUI adds, changes and fixes, and what comes in the next one.
---

## Next version

### Fixed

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
