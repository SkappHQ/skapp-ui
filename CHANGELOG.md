# Changelog

All notable changes to this project are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

Planned as 1.2.0, the first public release of skapp-ui as open source. It follows 1.0.7, the last private `@rootcodelabs/skapp-ui` release; there were no 1.1.x releases.

### Added

- Published to npm as `@skapp/skapp-ui` under the GNU AGPL-3.0 license.
- `exports` map with entries for the ESM bundle, TypeScript types and the stylesheet (`@skapp/skapp-ui/tailwind.css`, or `@import "@skapp/skapp-ui"` from CSS).
- Source maps for the ESM bundle.
- Public Storybook at https://skapphq.github.io/skapp-ui/.
- Contributor documentation, Code of Conduct and trademark policy.
- `TimelineGrid`: `offDays` prop that greys out days across the rows, such as weekends and holidays, and boxes their day numbers. A day's `label` is shown when hovering its number.
- `TimelineGrid`: `leaves` prop, `{ days, getCountLabel }`, where `days` has one entry per person per leave day. Leave days get an amber line under them in the header (and amber day numbers at week zoom), and each upper-row period shows how many people are on leave in it at its right end, kept in view while the period is scrolled. `getCountLabel` gives each count its accessible text.
- `TimelineGrid`: `onRangeChange` prop, called with the first and last rendered day whenever they change, so the app can fetch leave and holidays for the whole range (it can be wider than `monthsBefore` / `monthsAfter`).
- `GanttBar`: `leaveDays` prop. The bar splits around leave days inside it, which show as amber hatched segments.
- `GanttBar`: `getTooltipText` prop to set the hover tooltip from the date range and whether the bar has leave days.
- `TimelineGrid`: `"year"` zoom that shows whole years over quarters. Label quarters with the new `getQuarterLabel` prop, which also gets the year for the upper row at quarter zoom.

### Changed

- Peer dependencies (`@dnd-kit/*`, `react-day-picker`, `dompurify`, `tiptap-extension-resize-image`) are no longer bundled into the package; your app's installed versions are used instead.
- Declared `@tiptap/core`, `@tiptap/pm` and `@tiptap/suggestion` as peer dependencies, since the library imports them directly.
- `TimelineGrid`: `monthsBefore` and `monthsAfter` are now minimums. When they don't fill the visible width, more months are added before and after today, so zoomed-out views no longer end in empty space.
- **Breaking:** `TimelineGrid`: the header's upper row now groups the lower row at every zoom: weeks (e.g. "Nov 9 – 15") over days, months over week starts, quarters (e.g. "Q4 2026") over short month names, and years over quarters. Divider lines follow the lower row at quarter and year zoom, and the upper row otherwise. The today marker shows at week and month zoom only. Week zoom now shows weeks instead of month names in the upper row, and quarter zoom shows no upper-row labels unless `getQuarterLabel` is passed.
- `TimelineGrid`: when the grid gets wider and adds days before the range, it keeps the visible dates in place instead of scrolling back to today.
- `TimelineGrid`: new `getBarSpan` helper, passed to `renderRowContent` and `renderOverlay`, that gives a bar's left and width. Use its edges to anchor dependency arrows instead of adding `dayWidth` to `getOffset(end)`.

### Migrating from `@rootcodelabs/skapp-ui`

Earlier versions were published privately as `@rootcodelabs/skapp-ui`. To move to the public package:

1. Replace `@rootcodelabs/skapp-ui` with `@skapp/skapp-ui` in your `package.json`, imports and CSS (`@import` / `@source`).
2. Remove the `@rootcodelabs` registry entry from `.npmrc` if nothing else needs it.
3. Make sure the peer dependencies listed in the README are installed.

The component APIs are unchanged.

[Unreleased]: https://github.com/SkappHQ/skapp-ui/commits/develop
