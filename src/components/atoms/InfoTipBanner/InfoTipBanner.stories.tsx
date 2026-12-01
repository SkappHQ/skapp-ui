import type { Meta, StoryObj } from "@storybook/react";
import InfoTipBanner from "./InfoTipBanner";
import React from "react";

const meta: Meta<typeof InfoTipBanner> = {
  title: "Components/Atoms/InfoTipBanner",
  component: InfoTipBanner,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "InfoTipBanner displays error, warning and info notifications with contextual colors, icons, and messages. Used for critical alerts and important warnings that require user attention, and for neutral informational messages that do not.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    status: {
      control: { type: "select" },
      options: ["error", "warning", "info"],
      description:
        "The status type that determines the banner's color scheme and icon",
    },
    description: {
      control: { type: "text" },
      description: "The message content to display in the banner",
    },
  },
  args: {
    status: "warning",
    description: "This is a warning banner message",
  },
} satisfies Meta<typeof InfoTipBanner>;

export default meta;
type Story = StoryObj<typeof meta>;

// Basic banner examples for each status type
export const Error: Story = {
  args: {
    status: "error",
    description:
      "Something went wrong. Please try again or contact support if the problem persists.",
  },
  parameters: {
    docs: {
      description: {
        story:
          "Error banner with red background and error icon for critical alerts and system failures.",
      },
    },
  },
};

export const Warning: Story = {
  args: {
    status: "warning",
    description:
      "Please review your changes before proceeding. Some data may be lost.",
  },
  parameters: {
    docs: {
      description: {
        story:
          "Warning banner with yellow background and warning icon for cautionary messages.",
      },
    },
  },
};

export const Info: Story = {
  args: {
    status: "info",
    description:
      "Your changes are saved automatically. You can continue where you left off at any time.",
  },
  parameters: {
    docs: {
      description: {
        story:
          "Info banner with the primary background token and info icon for neutral, informational messages.",
      },
    },
  },
};

// InfoTipBanner without description
export const WithoutDescription: Story = {
  args: {
    status: "warning",
  },
  parameters: {
    docs: {
      description: {
        story:
          "InfoTipBanner can be displayed without a description, showing only the status icon and color.",
      },
    },
  },
};

// All status variations showcase
export const AllStatusTypes: Story = {
  render: () => (
    <div className="flex max-w-4xl flex-col gap-4 p-4">
      <div className="mb-2 text-lg font-semibold">
        All InfoTipBanner Status Types
      </div>
      <InfoTipBanner
        status="error"
        description="Error: Something went wrong. Please try again or contact support if the problem persists."
      />
      <InfoTipBanner
        status="warning"
        description="Warning: Please review your changes before proceeding. Some data may be lost."
      />
      <InfoTipBanner
        status="info"
        description="Info: Your changes are saved automatically as you type."
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Showcase of all available banner status types with their respective color schemes, icons, and typical use cases.",
      },
    },
  },
};

// Long text handling
export const WithLongText: Story = {
  render: () => (
    <div style={{ width: 513 }}>
      <InfoTipBanner
        status="warning"
        description="This is a long banner message that demonstrates how the component handles extensive text content. It should wrap properly and maintain readability while preserving the banner's visual integrity."
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Example showing how the banner handles longer text content with proper text wrapping inside a fixed width container.",
      },
    },
  },
};

// Short text examples
export const ShortMessages: Story = {
  render: () => (
    <div className="flex max-w-4xl flex-col gap-4 p-4">
      <div className="mb-2 text-lg font-semibold">
        Short InfoTipBanner Messages
      </div>
      <InfoTipBanner status="error" description="Error occurred" />
      <InfoTipBanner status="warning" description="Warning" />
      <InfoTipBanner status="error" description="Failed to save" />
      <InfoTipBanner status="warning" description="Review required" />
      <InfoTipBanner status="info" description="Changes saved" />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Examples of banners with short, concise messages for quick notifications.",
      },
    },
  },
};

// Common use cases
export const CommonUseCases: Story = {
  render: () => (
    <div className="flex max-w-4xl flex-col gap-4 p-4">
      <div className="mb-2 text-lg font-semibold">Common Use Cases</div>

      <div className="text-md mt-4 mb-2 font-medium text-gray-700">
        Authentication & Security
      </div>
      <InfoTipBanner
        status="error"
        description="Invalid credentials. Please check your username and password."
      />
      <InfoTipBanner
        status="warning"
        description="Your session will expire in 5 minutes. Please save your work."
      />
      <InfoTipBanner
        status="warning"
        description="Password will expire soon. Please update your password."
      />

      <div className="text-md mt-4 mb-2 font-medium text-gray-700">
        Data Operations
      </div>
      <InfoTipBanner
        status="warning"
        description="Data import in progress. Please do not close this window."
      />
      <InfoTipBanner
        status="error"
        description="Failed to save changes. Please check your internet connection."
      />
      <InfoTipBanner
        status="warning"
        description="Backup in progress. Please do not close this window."
      />

      <div className="text-md mt-4 mb-2 font-medium text-gray-700">
        System Updates
      </div>
      <InfoTipBanner
        status="warning"
        description="System maintenance scheduled for tonight at 2:00 AM EST."
      />
      <InfoTipBanner
        status="warning"
        description="New version available. Update recommended for security improvements."
      />
      <InfoTipBanner
        status="error"
        description="System error occurred. Please refresh the page or contact support."
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Real-world examples showing common banner use cases in different application contexts.",
      },
    },
  },
};

// Interactive example
export const Interactive: Story = {
  args: {
    status: "warning",
    description: "Customize this banner using the controls below",
  },
  parameters: {
    docs: {
      description: {
        story:
          "Interactive banner where you can modify the status and description using Storybook controls.",
      },
    },
  },
};

// Accessibility focused example
export const AccessibilityFocused: Story = {
  args: {
    status: "error",
    description:
      "This banner uses proper ARIA attributes and semantic markup for screen readers",
  },
  parameters: {
    docs: {
      description: {
        story:
          "InfoTipBanner with enhanced accessibility features including proper role attributes and semantic markup for screen readers.",
      },
    },
  },
};

// Mobile responsive examples
export const ResponsiveDesign: Story = {
  render: () => (
    <div className="flex flex-col gap-4 p-4">
      <div className="mb-2 text-lg font-semibold">Responsive Design</div>
      <div className="max-w-xs">
        <InfoTipBanner
          status="error"
          description="This banner adapts to smaller screen sizes and maintains readability"
        />
      </div>
      <div className="max-w-md">
        <InfoTipBanner
          status="warning"
          description="Medium width container example with proper text wrapping"
        />
      </div>
      <div className="max-w-lg">
        <InfoTipBanner
          status="error"
          description="Large width container showing how the banner scales with available space"
        />
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Examples showing how the banner adapts to different container sizes and maintains usability.",
      },
    },
  },
};

// Multiple banners showcase
export const MultipleBanners: Story = {
  render: () => (
    <div className="flex max-w-4xl flex-col gap-3 p-4">
      <div className="mb-2 text-lg font-semibold">Multiple Banners Stack</div>
      <InfoTipBanner
        status="error"
        description="Critical error: System is experiencing issues"
      />
      <InfoTipBanner
        status="warning"
        description="Warning: Maintenance scheduled for tonight"
      />
      <InfoTipBanner
        status="warning"
        description="Notice: New features available in beta"
      />
      <InfoTipBanner status="error" description="Error: Failed to sync data" />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Example showing how multiple banners can be stacked together with proper spacing.",
      },
    },
  },
};
