# Changelog

All notable changes to this project are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Changed

- `MarketingModal`: the action buttons now sit at the bottom right with the secondary button before the primary one, and the carousel dots sit at the bottom left. On the large full-bleed layout a single slide shows its buttons beside the text. The tag is purple instead of amber, and the close button has no background on any layout. The DOM and Tab order follow the new positions: the secondary button comes before the primary one, and the carousel dots come before the primary button, so check any tests that rely on the old order.

## [1.0.3] - 2026-12-29

### Changed

- `InputField` (and every component built on it, such as `PasswordInputField`, `SearchInputField`, `SingleDateField` and the number field of `ContactNumberInput`): the value of a disabled field can no longer be selected. For a display-only value that should stay copyable, use `readOnly` instead of `disabled`.

## [1.0.2] - 2026-12-17

### Added

- `TimelineGrid`: `leaves.getDetails` returns the content for a period's leave count badge, for the same days the badge counts (the part of the period inside the grid's range). When it is passed, the badge is a button that shows the content in a tooltip on hover or keyboard focus. The tooltip stays open while the pointer is over it, and after a click until another click, Escape, a click outside, focus moving on or the badge scrolling out of view. Long content scrolls, and the tooltip flips above the badge when there is no room below. `getDetails` is called during render while the tooltip is open, so it must be pure; when it returns nothing, the tooltip shows the count label.
- `ListTable`: `isRounded` (default `true`): pass `false` to remove the scroll container's rounded corners, for tables inside a parent that already rounds and clips them.
- `Badge`: `xs` size, a 19px tall pill for short text labels such as "New".
- `PerformanceIcon`, a speedometer icon for the Performance module.

### Changed

- `IconButton`: the badge is 19px tall with side padding, so the count sits centred with space around it instead of touching the edges, and it widens into a pill when the count doesn't fit the circle, so `99+` fits instead of overflowing it.
- `TimelineGrid`: the period label in the upper header row truncates next to the leave count badge, so they no longer overlap in narrow periods. Divider lines are drawn under rows, so bars, their tooltips and placeholders cover them, and so does an opaque row background from `renderRowContent`. At month zoom a day number next to a month line moves to its side instead of being crossed by it, except today's when the today pill covers it. A truncated period label shows its full text on hover. Timeline tooltips share one style and font. Today's date pill sits on the same line as the other day numbers.
- `TimelineGrid`: while a period scrolls in from the right, its leave count badge stops at the end of the period label instead of sliding over it.
- `NavigationalPanel`: item badges use the `xs` size with a gradient from `primary-text` to `primary`, matching the Skapp sidebar "New" badge.

## [1.0.1] - 2026-12-15

The public `@skapp/skapp-ui` package has its own version numbers, starting at 1.0.0. They do not continue from the private `@rootcodelabs/skapp-ui` package, so moving to 1.0.1 from a higher private version is not a downgrade.

### Added

- Published to npm as `@skapp/skapp-ui` under the GNU AGPL-3.0 license.
- `exports` map with entries for the ESM bundle, TypeScript types and the stylesheet (`@skapp/skapp-ui/tailwind.css`, or `@import "@skapp/skapp-ui"` from CSS).
- Source maps for the ESM bundle.
- Public Storybook at https://skapphq.github.io/skapp-ui/.
- Contributor documentation, Code of Conduct and trademark policy.

### Changed

- Peer dependencies (`@dnd-kit/*`, `react-day-picker`, `dompurify`, `tiptap-extension-resize-image`) are no longer bundled into the package; your app's installed versions are used instead.
- Declared `@tiptap/core`, `@tiptap/pm` and `@tiptap/suggestion` as peer dependencies, since the library imports them directly.
- `InputField` (and so the number field of `ContactNumberInput`): the filled state no longer shows the primary-accent border. A field with a value looks the same as an empty one; only focused (pressed) and error fields have a coloured border.
- `InputField`: the component's own focus, blur and change handling now runs when you pass your own `onFocus`, `onBlur` or `onChange`, so focused fields show the pressed style and go back to normal on blur.
- `GanttTodayLine`: the date pill is fully rounded with 12px semibold text and more horizontal padding, and no longer has a 22px minimum width. The diamond is smaller (8px) and sits just below the top of the line when there is no pill.
- `InputField`: Edge's own password reveal button is hidden, so `PasswordInputField` only shows its show/hide toggle.
- `GanttDependencyArrow`: the arrowhead stops 2px before `to`, so the bar no longer covers its tip. When `to` is left of `from` by more than half the vertical distance between them, the line loops out of the first bar into the gap next to its row and loops into the second bar from the gap next to that row, instead of running behind both bars. Between rows further apart it crosses the rows in between diagonally, behind their bars. Pass the new `rowHeight` prop if your rows are not 60px high.
- `TimelineGrid`: the today line and diamond are blue at every zoom, even when `--color-primary-accent` is overridden, and the diamond now also shows at quarter and year zoom. Week zoom no longer draws a today column or a divider between days; dividers separate the weeks at week zoom and the months at month zoom, through the lower header row. The today arrow button shows its label above it on hover or focus.
- `ContactNumberInput`: the required asterisk on the label now uses the same red as `InputField` and `TextArea`.
- `InputField` (and every component built on it: `PasswordInputField`, `SearchInputField` and the number field of `ContactNumberInput`) and `OtpInput`: a field the browser autofills keeps the background and text colour of its current state, including error and disabled, instead of the browser's autofill highlight. Checked in Chrome. An `InputField` given its own background or input styles (`customStyles.background`, `styleOverrides.inputContainer` or `styleOverrides.input`) keeps the browser's autofill look; add your own `autofill:` classes through `styleOverrides.input` to change it.
- `MarketingModal`: **breaking.** The Done fallback is gone, and `labels.done` is removed from `MarketingModalLabels`. Without `primaryButton`, a single-slide modal and the last carousel slide show no primary button, and the close button is always shown when the modal has no buttons, even with `showCloseButton={false}`. Remove `done` from the `labels` you pass, and pass `primaryButton` with `onClick: onClose` if you want a closing button.

### Migrating from `@rootcodelabs/skapp-ui`

Earlier versions were published privately as `@rootcodelabs/skapp-ui`. To move to the public package:

1. Replace `@rootcodelabs/skapp-ui` with `@skapp/skapp-ui` in your `package.json`, imports and CSS (`@import` / `@source`).
2. Remove the `@rootcodelabs` registry entry from `.npmrc` if nothing else needs it.
3. Make sure the peer dependencies listed in the README are installed.

Check the entries marked **breaking** under Changed before you upgrade.

[Unreleased]: https://github.com/SkappHQ/skapp-ui/compare/v1.0.3...develop
[1.0.3]: https://github.com/SkappHQ/skapp-ui/compare/v1.0.2...v1.0.3
[1.0.2]: https://github.com/SkappHQ/skapp-ui/compare/v1.0.1...v1.0.2
[1.0.1]: https://github.com/SkappHQ/skapp-ui/releases/tag/v1.0.1
