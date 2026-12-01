# skapp-ui

React component library for [Skapp](https://github.com/SkappHQ/skapp), built with TypeScript and Tailwind CSS v4.

[![npm version](https://img.shields.io/npm/v/@skapphq/skapp-ui.svg)](https://www.npmjs.com/package/@skapphq/skapp-ui)
[![License: AGPL-3.0](https://img.shields.io/badge/license-AGPL--3.0-blue.svg)](LICENSE)
[![Test](https://github.com/SkappHQ/skapp-ui/actions/workflows/test.yml/badge.svg)](https://github.com/SkappHQ/skapp-ui/actions/workflows/test.yml)
[![Build](https://github.com/SkappHQ/skapp-ui/actions/workflows/build.yml/badge.svg)](https://github.com/SkappHQ/skapp-ui/actions/workflows/build.yml)

**[Browse the components in Storybook →](https://skapphq.github.io/skapp-ui/)**

## Install

```bash
npm install @skapphq/skapp-ui
```

The package ships as an ES module with TypeScript types and a prebuilt stylesheet.

### Peer dependencies

`react` and `react-dom` (18 or 19) are required. The package also lists the libraries below as peer dependencies so your app controls their versions. The bundle is a single file that imports all of them, so install every one even if you only use some of the components:

| Used by                                                                                                                 | Packages                                                   |
| ----------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------- |
| `RichTextEditor` and the components built on it (`CommentSection`, `ReplySection`, `ApprovalCard`), `MultiSelectSearch` | `@tiptap/*` (v3), `tiptap-extension-resize-image`          |
| `ApprovalCard`, `CommentSection`                                                                                        | `dompurify`                                                |
| `DatePicker`, `DateRangePicker`                                                                                         | `react-day-picker` (v9)                                    |
| `DraggableDeleteTable`, `ListTable`                                                                                     | `@dnd-kit/core`, `@dnd-kit/sortable`, `@dnd-kit/utilities` |

npm 7 and later installs peer dependencies automatically. pnpm 8 and later does too. With Yarn, older pnpm versions or `--legacy-peer-deps`, install them all yourself; the full list and version ranges are in [`package.json`](package.json) under `peerDependencies`.

## Styles

Components are styled with Tailwind CSS, and the package includes a prebuilt stylesheet (`dist/tailwind.css`). Load it once in your app.

**Apps using Tailwind CSS v4** – import it from your main CSS file, after Tailwind:

```css
@import "tailwindcss";
@import "@skapphq/skapp-ui";
```

**Apps without Tailwind** – import the stylesheet from your entry file:

```tsx
import "@skapphq/skapp-ui/tailwind.css";
```

Things to know:

- The stylesheet includes Tailwind's base reset (preflight) and the library's theme tokens (for example `--color-primary-*` and `--color-label-*`).
- It loads the Inter and Noto Color Emoji fonts from Google Fonts with `@import url(...)`. If your app serves fonts itself or your bundler rejects remote imports, strip those rules in your PostCSS pipeline and load the fonts your own way.

## Usage

```tsx
import { useState } from "react";
import { Avatar, ButtonV2, InputField, MailIcon } from "@skapphq/skapp-ui";

export function InviteMember() {
  const [email, setEmail] = useState("");

  return (
    <div className="flex items-end gap-4">
      <Avatar id="current-user" firstName="Ada" lastName="Lovelace" size="lg" />
      <InputField
        label="Email"
        type="email"
        placeholder="name@example.com"
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        leftIcon={<MailIcon />}
        helperText="We'll send an invite to this address"
      />
      <ButtonV2 variant="primary" size="md" disabled={!email}>
        Send invite
      </ButtonV2>
    </div>
  );
}
```

Every component, its props and its variants are documented in [Storybook](https://skapphq.github.io/skapp-ui/).

## Contributing

Contributions are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md) for setup, the branch flow and the PR checklist, and please follow our [Code of Conduct](CODE_OF_CONDUCT.md).

## 📜 License

GNU AFFERO GENERAL PUBLIC LICENSE (see **[LICENSE](LICENSE)**).

## 🎨 Logo & Trademark

Please read our **[Trademark Policy](TRADEMARK_POLICY.md)**.
