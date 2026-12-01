import type { Meta, StoryObj } from "@storybook/react";
import React, { useState } from "react";
import BasicModal from "./BasicModal";
import { Button } from "../Button";

const meta: Meta<typeof BasicModal> = {
  title: "Components/Atoms/BasicModal",
  component: BasicModal,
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
    backdropBlur: {
      control: "boolean",
      description: "Applies a frosted-glass blur effect to the backdrop",
    },
    closeOnBackdropClick: {
      control: "boolean",
      description: "Closes the modal when clicking the backdrop",
    },
    backdropZIndex: {
      control: "number",
      description: "z-index of the backdrop overlay (default: 5)",
    },
    modalZIndex: {
      control: "number",
      description: "z-index of the modal container (default: 10)",
    },
    width: {
      control: "text",
      description: "Width of the modal dialog (e.g. '400px', '50%')",
    },
    height: {
      control: "text",
      description: "Height of the modal dialog (e.g. '300px', 'auto')",
    },
    id: {
      control: "text",
      description: "Unique identifier for the modal",
    },
    className: {
      control: "text",
      description: "Additional CSS classes for the modal wrapper",
    },
    children: {
      control: false,
      description: "Content to be displayed inside the modal",
    },
    onClose: {
      action: "closed",
      description: "Callback function called when the modal is closed",
    },
    ariaLabel: {
      control: "text",
      description:
        "Accessible name for the dialog; used only when no `${id}-title` element exists",
    },
  },
};

export default meta;
type Story = StoryObj<typeof BasicModal>;

// Default story with a simple modal
export const Default: Story = {
  render: (args) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
      <>
        <Button onClick={() => setIsOpen(true)} aria-label="Open basic modal">
          Open Basic Modal
        </Button>
        <BasicModal
          {...args}
          isOpen={isOpen}
          onClose={() => {
            setIsOpen(false);
            alert("Modal closed!");
          }}
        >
          <div className="p-4">
            <h2 className="mb-4 text-xl font-bold">Basic Modal Content</h2>
            <p className="mb-4">
              This is a simple basic modal with some content. You can put any
              content here.
            </p>
            <div className="flex gap-2">
              <Button
                onClick={() => {
                  setIsOpen(false);
                  alert("Action completed!");
                }}
                aria-label="Confirm action"
              >
                Confirm
              </Button>
              <Button
                variant="secondary"
                onClick={() => {
                  setIsOpen(false);
                  alert("Action cancelled!");
                }}
                aria-label="Cancel action"
              >
                Cancel
              </Button>
            </div>
          </div>
        </BasicModal>
      </>
    );
  },
  args: {
    id: "default-basic-modal",
    showBackDrop: true,
  },
};

// Modal whose title takes focus when the modal opens
export const WithFocusableTitle: Story = {
  render: (args) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
      <>
        <Button
          onClick={() => setIsOpen(true)}
          aria-label="Open modal with focusable title"
        >
          Open Modal
        </Button>
        <BasicModal {...args} isOpen={isOpen} onClose={() => setIsOpen(false)}>
          <div className="p-4">
            <h2
              id="focusable-title-modal-title"
              tabIndex={-1}
              className="mb-4 text-xl font-bold outline-none"
            >
              Modal With Focusable Title
            </h2>
            <p className="mb-4">
              Focus moves to the title when the modal opens. Tab moves to the
              first button and Shift+Tab to the last.
            </p>
            <div className="flex gap-2">
              <Button
                onClick={() => setIsOpen(false)}
                aria-label="Confirm action"
              >
                Confirm
              </Button>
              <Button
                variant="secondary"
                onClick={() => setIsOpen(false)}
                aria-label="Cancel action"
              >
                Cancel
              </Button>
            </div>
          </div>
        </BasicModal>
      </>
    );
  },
  args: {
    id: "focusable-title-modal",
    showBackDrop: true,
  },
};

// Modal without backdrop
export const WithoutBackdrop: Story = {
  render: (args) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
      <>
        <Button
          onClick={() => setIsOpen(true)}
          aria-label="Open modal without backdrop"
        >
          Open Modal (No Backdrop)
        </Button>
        <BasicModal
          {...args}
          isOpen={isOpen}
          onClose={() => {
            setIsOpen(false);
            alert("Modal closed without backdrop!");
          }}
        >
          <div className="p-4">
            <h2 className="mb-4 text-xl font-bold">No Backdrop Modal</h2>
            <p className="mb-4">
              This modal doesn't have a backdrop. Notice how you can see the
              content behind it more clearly.
            </p>
            <Button
              onClick={() => {
                setIsOpen(false);
                alert("Modal closed!");
              }}
              aria-label="Close modal"
            >
              Close
            </Button>
          </div>
        </BasicModal>
      </>
    );
  },
  args: {
    id: "no-backdrop-modal",
    showBackDrop: false,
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
          aria-label="Open custom styled modal"
        >
          Open Custom Styled Modal
        </Button>
        <BasicModal
          {...args}
          isOpen={isOpen}
          onClose={() => {
            setIsOpen(false);
            alert("Custom styled modal closed!");
          }}
        >
          <div className="rounded-lg border-2 border-purple-200 bg-gradient-to-br from-blue-50 to-purple-50 p-6">
            <h2 className="mb-4 text-2xl font-bold text-purple-800">
              Custom Styled Modal
            </h2>
            <p className="mb-4 text-gray-700">
              This modal has custom styling applied through additional CSS
              classes. It demonstrates how you can customize the appearance of
              the basic modal.
            </p>
            <div className="flex gap-2">
              <Button
                onClick={() => {
                  setIsOpen(false);
                  alert("Custom action completed!");
                }}
                aria-label="Complete custom action"
              >
                Custom Action
              </Button>
              <Button
                variant="tertiary"
                onClick={() => {
                  setIsOpen(false);
                  alert("Custom modal dismissed!");
                }}
                aria-label="Dismiss custom modal"
              >
                Dismiss
              </Button>
            </div>
          </div>
        </BasicModal>
      </>
    );
  },
  args: {
    id: "custom-styled-modal",
    showBackDrop: true,
    className: "border-4 border-purple-300 shadow-2xl",
  },
};

// Custom size & z-index
export const CustomSizeAndZIndex: Story = {
  render: (args) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
      <>
        <Button onClick={() => setIsOpen(true)} aria-label="Open sized modal">
          Open Custom Size Modal
        </Button>
        <BasicModal {...args} isOpen={isOpen} onClose={() => setIsOpen(false)}>
          <div className="p-6">
            <h2 className="mb-4 text-xl font-bold">
              Custom Size &amp; Z-Index
            </h2>
            <p className="mb-4 text-gray-600">
              This modal has a fixed width, height, and custom z-index values
              set via props.
            </p>
            <Button onClick={() => setIsOpen(false)} aria-label="Close modal">
              Close
            </Button>
          </div>
        </BasicModal>
      </>
    );
  },
  args: {
    id: "custom-size-modal",
    showBackDrop: true,
    width: 480,
    height: 280,
    backdropZIndex: 5,
    modalZIndex: 10,
  },
};
