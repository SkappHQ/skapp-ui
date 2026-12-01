import type { Meta, StoryObj } from "@storybook/react";
import React, { useState } from "react";
import UpgradeToCoreModal from "./UpgradeToCoreModal";
import { Button } from "../../atoms/Button";
import { storyIllustration } from "../../../assets/stories";

const StatusUpgradeToCore = storyIllustration;

const meta: Meta<typeof UpgradeToCoreModal> = {
  title: "Components/Molecules/UpgradeToCoreModal",
  component: UpgradeToCoreModal,
  parameters: {
    layout: "fullscreen",
  },
  decorators: [
    (Story) => (
      <div style={{ minHeight: "100vh", padding: "20px" }}>
        <Story />
      </div>
    ),
  ],
  argTypes: {
    isOpen: {
      control: "boolean",
      description: "Controls whether the modal is open or closed",
    },
    showBackDrop: {
      control: "boolean",
      description: "Controls whether to show the backdrop",
    },
    id: {
      control: "text",
      description: "Unique identifier for the modal",
    },
    title: {
      control: "text",
      description: "Title text for the modal",
    },
    closeIconButton: {
      control: "object",
      description:
        "Props for the close icon button (excluding icon, id, and isRounded)",
    },
    description: {
      control: "object",
      description: "Description text with optional two parts",
    },
    button: {
      control: "object",
      description:
        "Optional — omit to render the modal without an action button. When provided, configures the upgrade action button.",
    },
    image: {
      control: "object",
      description: "Image configuration with src and alt text (required)",
    },
    onClose: {
      action: "close",
      description: "Callback function called when the modal is closed",
    },
    className: {
      control: "object",
      description:
        "Custom styling classes for different parts including content and image styling",
    },
  },
};

export default meta;
type Story = StoryObj<typeof UpgradeToCoreModal>;

// Default upgrade modal
export const Default: Story = {
  render: (args) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
      <>
        <Button
          onClick={() => setIsOpen(true)}
          aria-label="Open upgrade to core modal"
        >
          Open Upgrade Modal
        </Button>
        <UpgradeToCoreModal
          {...args}
          isOpen={isOpen}
          onClose={() => {
            setIsOpen(false);
          }}
          closeIconButton={{
            onClick: () => setIsOpen(false),
            "aria-label": "Close modal",
          }}
          button={{
            ...args.button,
            onClick: () => {
              setIsOpen(false);
              alert("Upgrade to Core initiated!");
            },
          }}
        />
      </>
    );
  },
  args: {
    id: "upgrade-core-modal",
    showBackDrop: true,
    title: "Upgrade to Core",
    closeIconButton: {
      onClick: () => console.log("Close button clicked"),
      "aria-label": "Close modal",
    },
    description: {
      children: (
        <>
          <p className="mb-2 text-sm text-gray-700">
            Unlock advanced features and enhanced capabilities with our Core
            plan.
          </p>
          <p className="text-sm text-gray-700">
            Get access to premium tools, priority support, and unlimited usage.
          </p>
        </>
      ),
    },
    button: {
      children: "Upgrade Now",
      variant: "primary",
    },
    image: {
      src: StatusUpgradeToCore,
      alt: "Core features illustration",
    },
  },
};

// With single description
export const SingleDescription: Story = {
  render: (args) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
      <>
        <Button
          onClick={() => setIsOpen(true)}
          aria-label="Open upgrade modal with single description"
        >
          Open Single Description Modal
        </Button>
        <UpgradeToCoreModal
          {...args}
          isOpen={isOpen}
          onClose={() => {
            setIsOpen(false);
          }}
          closeIconButton={{
            onClick: () => setIsOpen(false),

            "aria-label": "Close modal",
          }}
          button={{
            ...args.button,
            onClick: () => {
              setIsOpen(false);
              alert("Single description upgrade initiated!");
            },
          }}
        />
      </>
    );
  },
  args: {
    id: "single-description-modal",
    showBackDrop: true,
    title: "Upgrade Required",
    closeIconButton: {
      onClick: () => console.log("Close button clicked"),
      "aria-label": "Close upgrade modal",
    },
    description: {
      children: (
        <p className="text-sm text-gray-700">
          This feature requires a Core subscription. Upgrade now to continue
          using advanced functionality.
        </p>
      ),
    },
    button: {
      children: "Get Core Access",
      variant: "primary",
    },
    image: {
      src: StatusUpgradeToCore,
      alt: "Premium access illustration",
    },
  },
};

// Custom styled modal
export const CustomStyled: Story = {
  render: (args) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
      <>
        <Button
          onClick={() => setIsOpen(true)}
          aria-label="Open custom styled upgrade modal"
        >
          Open Custom Styled Modal
        </Button>
        <UpgradeToCoreModal
          {...args}
          isOpen={isOpen}
          onClose={() => {
            setIsOpen(false);
          }}
          closeIconButton={{
            onClick: () => setIsOpen(false),

            "aria-label": "Close modal",
          }}
          button={{
            ...args.button,
            onClick: () => {
              setIsOpen(false);
              alert("Custom styled upgrade initiated!");
            },
          }}
        />
      </>
    );
  },
  args: {
    id: "custom-styled-modal",
    showBackDrop: true,
    title: "Enterprise Upgrade",
    closeIconButton: {
      onClick: () => console.log("Close button clicked"),
      "aria-label": "Close enterprise modal",
    },
    description: {
      children: (
        <>
          <p className="mb-2 text-sm text-gray-700">
            Take your business to the next level with our Enterprise solution.
          </p>
          <p className="text-sm text-gray-700">
            Advanced analytics, dedicated support, and enterprise-grade
            security.
          </p>
        </>
      ),
    },
    button: {
      children: "Contact Sales",
      variant: "primary",
    },
    image: {
      src: StatusUpgradeToCore,
      alt: "Enterprise features illustration",
    },
    className: {
      wrapper: "border-2 border-purple-200 shadow-xl",
      content: {
        wrapper: "bg-purple-50",
        header: {
          container: "mb-2",
          title: {
            container: "mb-2",
            text: "text-purple-800 text-3xl",
          },
        },
        description: {
          container: "mb-6",
          text: "text-purple-700 text-base",
        },
      },
      image: {
        container: "rounded-r-3xl overflow-hidden",
        image: "opacity-90",
      },
    },
  },
};

// Without backdrop
export const WithoutBackdrop: Story = {
  render: (args) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
      <>
        <Button
          onClick={() => setIsOpen(true)}
          aria-label="Open upgrade modal without backdrop"
        >
          Open Modal (No Backdrop)
        </Button>
        <UpgradeToCoreModal
          {...args}
          isOpen={isOpen}
          onClose={() => {
            setIsOpen(false);
          }}
          closeIconButton={{
            onClick: () => setIsOpen(false),

            "aria-label": "Close modal",
          }}
          button={{
            ...args.button,
            onClick: () => {
              setIsOpen(false);
              alert("No backdrop upgrade initiated!");
            },
          }}
        />
      </>
    );
  },
  args: {
    id: "no-backdrop-modal",
    showBackDrop: false,
    title: "Upgrade Available",
    closeIconButton: {
      onClick: () => console.log("Close button clicked"),
      "aria-label": "Close backdrop modal",
    },
    description: {
      children: (
        <>
          <p className="mb-2 text-sm text-gray-700">
            This modal demonstrates the upgrade experience without a backdrop.
          </p>
          <p className="text-sm text-gray-700">
            Notice how the background content remains visible.
          </p>
        </>
      ),
    },
    button: {
      children: "Upgrade Now",
      variant: "primary",
    },
    image: {
      src: StatusUpgradeToCore,
      alt: "Upgrade available illustration",
    },
  },
};

// With long title
export const WithLongTitle: Story = {
  render: (args) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
      <>
        <Button
          onClick={() => setIsOpen(true)}
          aria-label="Open upgrade modal with long title"
        >
          Open Long Title Modal
        </Button>
        <UpgradeToCoreModal
          {...args}
          isOpen={isOpen}
          onClose={() => {
            setIsOpen(false);
          }}
          closeIconButton={{
            onClick: () => setIsOpen(false),

            "aria-label": "Close modal",
          }}
          button={{
            ...args.button,
            onClick: () => {
              setIsOpen(false);
              alert("Long title upgrade initiated!");
            },
          }}
        />
      </>
    );
  },
  args: {
    id: "long-title-modal",
    showBackDrop: true,
    title: "Upgrade to Premium Enterprise Professional Core Business Solution",
    closeIconButton: {
      onClick: () => console.log("Close button clicked"),
      "aria-label": "Close long title modal",
    },
    description: {
      children: (
        <>
          <p className="mb-2 text-sm text-gray-700">
            Experience the power of our comprehensive enterprise solution with
            advanced features.
          </p>
          <p className="text-sm text-gray-700">
            This demonstrates how the modal handles longer titles gracefully
            while maintaining proper layout.
          </p>
        </>
      ),
    },
    button: {
      children: "Upgrade Now",
      variant: "primary",
    },
    image: {
      src: StatusUpgradeToCore,
      alt: "Premium enterprise illustration",
    },
  },
};

// Without button
export const WithoutButton: Story = {
  render: (args) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
      <>
        <Button
          onClick={() => setIsOpen(true)}
          aria-label="Open upgrade modal without button"
        >
          Open Modal (No Button)
        </Button>
        <UpgradeToCoreModal
          {...args}
          isOpen={isOpen}
          onClose={() => {
            setIsOpen(false);
          }}
          closeIconButton={{
            onClick: () => setIsOpen(false),
            "aria-label": "Close modal",
          }}
        />
      </>
    );
  },
  args: {
    id: "no-button-modal",
    showBackDrop: true,
    title: "Upgrade to Core",
    closeIconButton: {
      onClick: () => console.log("Close button clicked"),
      "aria-label": "Close modal",
    },
    description: {
      children: (
        <>
          <p className="mb-2 text-sm text-gray-700">
            Unlock advanced features and enhanced capabilities with our Core
            plan.
          </p>
          <p className="text-sm text-gray-700">
            Contact your administrator to request an upgrade.
          </p>
        </>
      ),
    },
    image: {
      src: StatusUpgradeToCore,
      alt: "Core features illustration",
    },
  },
};
