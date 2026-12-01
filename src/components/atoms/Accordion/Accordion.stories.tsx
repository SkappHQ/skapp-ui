import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import Accordion from "./Accordion";

const meta: Meta<typeof Accordion> = {
  title: "Components/Atoms/Accordion",
  component: Accordion,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: `
# Accordion Component

A collapsible accordion component for expanding and collapsing content.

## Basic Usage

\`\`\`tsx
import { Accordion } from '@skapphq/skapp-ui';

<Accordion
  accordianHeader="Click to expand"
  expandedContainer={<p>Content inside the accordion</p>}
  defaultOpen={false}
/>
\`\`\`

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| \`accordianHeader\` | ReactNode | required | Content displayed in the header (always visible) |
| \`expandedContainer\` | ReactNode | required | Content displayed when expanded |
| \`defaultOpen\` | boolean | false | Whether accordion is initially expanded |
| \`className\` | string | undefined | Additional classes for styling |
| \`ariaLabel\` | string | undefined | Accessible label for screen readers |
| \`id\` | string | auto-generated | Custom ID for the accordion |
| \`expandIcon\` | object | \`{ show: true, showIconWhenOpen: true, icon: <ChevronDown /> }\` | Customization for the expand icon |

## Accessibility

The Accordion component follows WAI-ARIA best practices:
- Uses \`aria-expanded\`, \`aria-controls\`, and \`aria-labelledby\`
- Supports keyboard navigation (Enter/Space to toggle)
- Properly identifies regions for screen readers
`,
      },
    },
  },
  argTypes: {
    accordionHeader: {
      control: "text",
      description: "Content displayed in the accordion header",
      table: {
        type: { summary: "ReactNode" },
      },
    },
    expandedContainer: {
      control: "text",
      description: "Content displayed when the accordion is expanded",
      table: {
        type: { summary: "ReactNode" },
      },
    },
    defaultOpen: {
      control: "boolean",
      description: "Whether the accordion is initially expanded",
      table: {
        type: { summary: "boolean" },
        defaultValue: { summary: "false" },
      },
    },
    className: {
      control: "text",
      description: "Additional CSS classes to apply to the accordion",
      table: {
        type: { summary: "string" },
      },
    },
    ariaLabel: {
      control: "text",
      description: "Accessible label for screen readers",
      table: {
        type: { summary: "string" },
      },
    },
    id: {
      control: "text",
      description:
        "Custom ID for the accordion (auto-generated if not provided)",
      table: {
        type: { summary: "string" },
      },
    },
    expandIcon: {
      control: "object",
      description: "Customization for the expand icon",
      table: {
        type: { summary: "object" },
        defaultValue: {
          summary:
            "{ show: true, showIconWhenOpen: true, icon: <ChevronDown /> }",
        },
      },
    },
  },
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof Accordion>;

export const Default: Story = {
  args: {
    accordionHeader: "Click to expand this accordion",
    expandedContainer: (
      <p className="text-sm">
        This is the content inside the accordion. It can contain any React
        elements including text, images, forms, etc.
      </p>
    ),
    defaultOpen: false,
  },
};

export const OpenByDefault: Story = {
  args: {
    accordionHeader: <div className="font-medium">Pre-expanded accordion</div>,
    expandedContainer: (
      <p className="text-sm">
        This accordion is expanded by default when the page loads.
      </p>
    ),
    defaultOpen: true,
  },
};

export const CustomStyle: Story = {
  args: {
    accordionHeader: "Styled Accordion",
    expandedContainer: (
      <p className="text-sm">This accordion has custom styling applied.</p>
    ),
    className: "border-blue-500 border-2",
  },
};

export const NoIcon: Story = {
  args: {
    accordionHeader: "No Expand Icon",
    expandedContainer: (
      <p className="text-sm">
        This accordion doesn't show the expand/collapse icon.
      </p>
    ),
    expandIcon: { show: false },
  },
};

export const AccessibleExample: Story = {
  args: {
    accordionHeader: "Accessible Accordion",
    expandedContainer: (
      <p className="text-sm">
        This accordion has a custom aria label for better screen reader support.
      </p>
    ),
    ariaLabel: "Expand or collapse the accessibility information section",
    id: "accessible-accordion",
  },
};

export const ComplexContent: Story = {
  args: {
    accordionHeader: (
      <div className="flex w-full items-center justify-between">
        <span className="font-medium">Advanced Example</span>
        <span className="text-xs text-blue-500">With rich content</span>
      </div>
    ),
    expandedContainer: (
      <div className="space-y-2">
        <h3 className="font-medium">Rich Content Inside</h3>
        <p className="text-sm">
          This accordion contains more complex content with multiple elements.
        </p>
        <ul className="list-disc pl-5 text-sm">
          <li>Feature one</li>
          <li>Feature two</li>
          <li>Feature three</li>
        </ul>
      </div>
    ),
  },
};
