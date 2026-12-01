import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import DocumentCard from "./DocumentCard";
import { EditIcon, TrashIcon, DownloadIcon } from "../../../icons";

// Sample kebab menu props for stories
const sampleKebabMenuProps = {
  id: "document-card-kebab-menu",
  menuItems: [
    {
      id: "edit",
      label: "Edit",
      onClick: () => alert("Edit clicked"),
      icon: { start: <EditIcon /> }
    },
    {
      id: "download", 
      label: "Download",
      onClick: () => alert("Download clicked"),
      icon: { start: <DownloadIcon /> }
    },
    {
      id: "delete",
      label: "Delete", 
      onClick: () => alert("Delete clicked"),
      icon: { start: <TrashIcon /> }
    }
  ]
};

const meta: Meta<typeof DocumentCard> = {
  title: "Components/Molecules/DocumentCard",
  component: DocumentCard,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: "A display-only document card component for showing document information with kebab menu for actions.",
      },
    },
  },
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    title: "Project Documentation",
    description: "A comprehensive guide to the project setup and configuration.",
    kebabMenuProps: sampleKebabMenuProps,
  },
  parameters: {
    docs: {
      description: {
        story: "The default DocumentCard showing a simple document title and description with kebab menu.",
      },
    },
  },
};

export const WithCustomMaxWidth: Story = {
  args: {
    title: "Long Document Title That Might Need Width Control",
    description: "This is a longer description to demonstrate how the maxWidth prop can help control the layout and prevent breaking.",
    maxWidth: "max-w-md",
    kebabMenuProps: sampleKebabMenuProps,
  },
  parameters: {
    docs: {
      description: {
        story: "DocumentCard with custom max width to control layout breaking.",
      },
    },
  },
};

export const WithCustomDescriptionStyle: Story = {
  args: {
    title: "Styled Document",
    description: "This description has custom styling applied.",
    descriptionClassName: "text-blue-600 font-medium",
    kebabMenuProps: sampleKebabMenuProps,
  },
  parameters: {
    docs: {
      description: {
        story: "DocumentCard with custom description styling using descriptionClassName prop.",
      },
    },
  },
};

export const CompactWidth: Story = {
  args: {
    title: "Compact Card",
    description: "Short and sweet description for a compact layout.",
    maxWidth: "max-w-sm",
    descriptionClassName: "truncate",
    kebabMenuProps: sampleKebabMenuProps,
  },
  parameters: {
    docs: {
      description: {
        story: "DocumentCard with compact width and truncated description to prevent overflow.",
      },
    },
  },
};

export const IconTop: Story = {
  args: {
    title: "Icon at Top",
    description: "This card has the icon aligned to the top of the content area.",
    iconPosition: "top",
    kebabMenuProps: sampleKebabMenuProps,
  },
  parameters: {
    docs: {
      description: {
        story: "DocumentCard with icon positioned at the top of the content.",
      },
    },
  },
};

export const IconCenter: Story = {
  args: {
    title: "Icon Centered",
    description: "This card has the icon aligned to the center (default behavior).",
    iconPosition: "center",
    kebabMenuProps: sampleKebabMenuProps,
  },
  parameters: {
    docs: {
      description: {
        story: "DocumentCard with icon positioned at the center of the content (default).",
      },
    },
  },
};

export const IconBottom: Story = {
  args: {
    title: "Icon at Bottom",
    description: "This card has the icon aligned to the bottom of the content area.",
    iconPosition: "bottom",
    kebabMenuProps: sampleKebabMenuProps,
  },
  parameters: {
    docs: {
      description: {
        story: "DocumentCard with icon positioned at the bottom of the content.",
      },
    },
  },
};

export const AccessibilityScreenReader: Story = {
  args: {
    title: "Accessible Document Card",
    description: "This card has proper screen reader support and accessibility features.",
    ariaLabel: "Project documentation with menu options",
    kebabMenuProps: sampleKebabMenuProps,
  },
  parameters: {
    docs: {
      description: {
        story: "DocumentCard with custom aria-label for enhanced screen reader support.",
      },
    },
  },
};

export const InListContext: Story = {
  args: {
    title: "Document in List",
    description: "This card is part of a list and has proper list item role.",
    isInList: true,
    kebabMenuProps: sampleKebabMenuProps,
  },
  parameters: {
    docs: {
      description: {
        story: "DocumentCard configured for use within a list with proper ARIA roles.",
      },
    },
  },
};

export const CustomScreenReaderText: Story = {
  args: {
    title: "Custom Accessibility",
    description: "Custom screen reader text example.",
    screenReaderSummary: (title, description) => 
      `Document titled ${title}. ${description}. Menu available for document actions.`,
    kebabMenuProps: sampleKebabMenuProps,
  },
  parameters: {
    docs: {
      description: {
        story: "DocumentCard with custom screen reader text using a function for dynamic content.",
      },
    },
  },
};

export const CustomMenuAccessibility: Story = {
  args: {
    title: "Custom Menu Accessibility",
    description: "This card has custom accessibility labels for the kebab menu button.",
    kebabMenuProps: sampleKebabMenuProps,
  },
  parameters: {
    docs: {
      description: {
        story: "DocumentCard with kebab menu for document actions.",
      },
    },
  },
};

export const NonInteractive: Story = {
  args: {
    title: "Display-Only Document",
    description: "This card is for display purposes with minimal accessibility focus.",
    role: "article",
    kebabMenuProps: sampleKebabMenuProps,
  },
  parameters: {
    docs: {
      description: {
        story: "DocumentCard optimized for display-only contexts. Note: tabIndex is handled internally for accessibility.",
      },
    },
  },
};

export const LongTitleControl: Story = {
  args: {
    title: "VeryLongDocumentNameWithoutSpacesThatMightBreakLayout",
    description: "This demonstrates how to control long titles that might break the layout.",
    titleClassName: "break-all max-w-40",
    kebabMenuProps: sampleKebabMenuProps,
  },
  parameters: {
    docs: {
      description: {
        story: "DocumentCard with custom title styling to handle long words using titleClassName prop. Uses 'break-all' and 'max-w-40' to control width.",
      },
    },
  },
};

export const TitleWithWordWrap: Story = {
  args: {
    title: "Another-Very-Long-Title-With-Hyphens-That-Needs-Control",
    description: "Word wrapping example for hyphenated titles.",
    titleClassName: "break-words text-wrap max-w-48",
    kebabMenuProps: sampleKebabMenuProps,
  },
  parameters: {
    docs: {
      description: {
        story: "DocumentCard with word wrapping for hyphenated titles using 'break-words' and controlled width.",
      },
    },
  },
};

export const TitleEllipsis: Story = {
  args: {
    title: "This is a very long title that should be truncated with ellipsis when it exceeds the container width",
    description: "Default truncate behavior with ellipsis.",
    titleClassName: "max-w-32",
    kebabMenuProps: sampleKebabMenuProps,
  },
  parameters: {
    docs: {
      description: {
        story: "DocumentCard with custom max-width on title, keeping the default truncate behavior for clean ellipsis display.",
      },
    },
  },
};
