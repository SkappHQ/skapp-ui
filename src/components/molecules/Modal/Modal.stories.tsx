import React, { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { fn } from "storybook/test";
import Modal from "./Modal";
import { Button } from "../../atoms/Button";
import { PlusIcon, SaveIcon, TrashIcon, EditIcon } from "../../../icons";

const meta: Meta<typeof Modal> = {
  title: "Components/Molecules/Modal",
  component: Modal,
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "A flexible Modal component with backdrop support, header with optional back/close buttons, content area, and footer with action buttons. The modal provides keyboard navigation, focus management, and accessibility features.",
      },
    },
  },
  decorators: [
    (Story) => (
      <div
        style={{ minHeight: "100vh", position: "relative", padding: "2rem" }}
      >
        <Story />
      </div>
    ),
  ],
  tags: ["autodocs"],
  argTypes: {
    isOpen: {
      control: { type: "boolean" },
      description: "Controls whether the modal is visible",
    },
    id: {
      control: { type: "text" },
      description: "Unique identifier for the modal",
    },
    title: {
      control: { type: "text" },
      description: "Title displayed in the modal header",
    },
    iconButtons: {
      control: { type: "object" },
      description: "Configuration for back and close icon buttons",
    },
    buttons: {
      control: { type: "object" },
      description: "Primary and secondary action buttons in the footer",
    },
    children: {
      control: { type: "text" },
      description: "Content to display in the modal body",
    },
    className: {
      control: { type: "object" },
      description:
        "Custom CSS classes for styling different parts of the modal",
    },
    onClose: {
      action: "close",
      description: "Callback function called when the modal is closed",
    },
  },
  args: {
    id: "example-modal",
    title: "Example Modal",
    children: "This is the modal content.",
    iconButtons: {
      closeButton: {
        isVisible: true,
        onClick: fn(),
        onKeyDown: (event) => {
          if (event.key === "Enter" || event.key === " ") {
            fn();
          }
        },
      },
    },
  },
} satisfies Meta<typeof Modal>;

export default meta;
type Story = StoryObj<typeof meta>;

// Basic Modal with Close Button
export const Default: Story = {
  render: (args) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
      <>
        <Button
          variant="primary"
          onClick={() => setIsOpen(true)}
          icon={<EditIcon />}
        >
          Open Modal
        </Button>
        {isOpen && (
          <Modal
            {...args}
            isOpen={isOpen}
            onClose={() => {
              setIsOpen(false);
            }}
            iconButtons={{
              closeButton: {
                isVisible: true,
                onClick: () => {
                  setIsOpen(false);
                },
                onKeyDown: (event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    setIsOpen(false);
                  }
                },
                "aria-label": "Close modal",
              },
            }}
          >
            <div className="space-y-4">
              <p>This is a basic modal with a close button and backdrop.</p>
              <p>
                Click the close button (×) or press Escape to close the modal.
              </p>
            </div>
          </Modal>
        )}
      </>
    );
  },
  args: {
    title: "Basic Modal",
  },
};

// Modal with Action Buttons
export const WithActionButtons: Story = {
  render: (args) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
      <>
        <Button
          variant="primary"
          onClick={() => setIsOpen(true)}
          icon={<PlusIcon />}
        >
          Create New Item
        </Button>
        {isOpen && (
          <Modal
            {...args}
            isOpen={isOpen}
            onClose={() => {
              setIsOpen(false);
            }}
            iconButtons={{
              closeButton: {
                isVisible: true,
                onClick: () => {
                  setIsOpen(false);
                },
                onKeyDown: (event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    setIsOpen(false);
                  }
                },
                "aria-label": "Close create item modal",
              },
            }}
            buttons={{
              primary: {
                children: "Save Changes",
                icon: <SaveIcon />,
                onClick: () => {
                  setIsOpen(false);
                },
              },
              secondary: {
                children: "Cancel",
                onClick: () => {
                  setIsOpen(false);
                },
              },
            }}
          >
            <div className="space-y-4">
              <p>This modal includes primary and secondary action buttons.</p>
              <div className="space-y-2">
                <label className="block text-sm font-medium">Name</label>
                <input
                  type="text"
                  className="w-full rounded-md border border-gray-300 px-3 py-2"
                  placeholder="Enter item name"
                />
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-medium">Description</label>
                <textarea
                  className="w-full rounded-md border border-gray-300 px-3 py-2"
                  rows={3}
                  placeholder="Enter description"
                />
              </div>
            </div>
          </Modal>
        )}
      </>
    );
  },
  args: {
    title: "Create New Item",
  },
};

// Modal with Back Button
export const WithBackButton: Story = {
  render: (args) => {
    const [isOpen, setIsOpen] = useState(false);
    const [step, setStep] = useState(1);

    const handleBack = () => {
      if (step > 1) {
        setStep(step - 1);
      } else {
        setIsOpen(false);
      }
    };

    return (
      <>
        <Button
          variant="primary"
          onClick={() => {
            setIsOpen(true);
            setStep(1);
          }}
          icon={<EditIcon />}
        >
          Multi-Step Process
        </Button>
        {isOpen && (
          <Modal
            {...args}
            isOpen={isOpen}
            onClose={() => {
              setIsOpen(false);
            }}
            title={`Step ${step} of 3`}
            iconButtons={{
              backButton: {
                isVisible: true,
                onClick: () => {
                  if (step > 1) {
                    setStep(step - 1);
                  } else {
                    setIsOpen(false);
                  }
                },
                onKeyDown: (event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    if (step > 1) {
                      setStep(step - 1);
                    } else {
                      setIsOpen(false);
                    }
                  }
                },
                "aria-label": "Go back to previous step",
              },
              closeButton: {
                isVisible: true,
                onClick: () => {
                  setIsOpen(false);
                },
                onKeyDown: (event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    setIsOpen(false);
                  }
                },
                "aria-label": "Close multi-step modal",
              },
            }}
            buttons={{
              primary: {
                children: step < 3 ? "Next" : "Finish",
                onClick: () => {
                  if (step < 3) {
                    setStep(step + 1);
                  } else {
                    setIsOpen(false);
                    setStep(1);
                  }
                },
              },
              secondary: {
                children: "Cancel",
                onClick: () => {
                  setIsOpen(false);
                  setStep(1);
                },
              },
            }}
          >
            <div className="space-y-4">
              <p>
                This modal demonstrates a multi-step process with a back button.
              </p>
              {step === 1 && (
                <div className="rounded-md bg-blue-50 p-4">
                  <h4 className="font-semibold">Step 1: Basic Information</h4>
                  <p>Collect basic information from the user.</p>
                </div>
              )}
              {step === 2 && (
                <div className="rounded-md bg-green-50 p-4">
                  <h4 className="font-semibold">Step 2: Additional Details</h4>
                  <p>Gather additional details and preferences.</p>
                </div>
              )}
              {step === 3 && (
                <div className="rounded-md bg-purple-50 p-4">
                  <h4 className="font-semibold">Step 3: Review & Confirm</h4>
                  <p>Review all information before submitting.</p>
                </div>
              )}
            </div>
          </Modal>
        )}
      </>
    );
  },
};

// Confirmation Modal
export const ConfirmationModal: Story = {
  render: (args) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
      <>
        <Button
          variant="error"
          onClick={() => setIsOpen(true)}
          icon={<TrashIcon />}
        >
          Delete Item
        </Button>
        {isOpen && (
          <Modal
            {...args}
            isOpen={isOpen}
            onClose={() => {
              setIsOpen(false);
            }}
            iconButtons={{
              closeButton: {
                isVisible: true,
                onClick: () => {
                  setIsOpen(false);
                },
                onKeyDown: (event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    setIsOpen(false);
                  }
                },
                "aria-label": "Close delete confirmation modal",
              },
            }}
            buttons={{
              primary: {
                children: "Delete",
                variant: "error",
                icon: <TrashIcon />,
                onClick: () => {
                  setIsOpen(false);
                },
              },
              secondary: {
                children: "Cancel",
                onClick: () => {
                  setIsOpen(false);
                },
              },
            }}
          >
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-100">
                  <div className="scale-150 text-red-600">
                    <TrashIcon />
                  </div>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">Delete Item</h4>
                  <p className="text-gray-600">
                    Are you sure you want to delete this item? This action
                    cannot be undone.
                  </p>
                </div>
              </div>
            </div>
          </Modal>
        )}
      </>
    );
  },
  args: {
    title: "Confirm Deletion",
  },
};

// Large Content Modal
export const LargeContentModal: Story = {
  render: (args) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
      <>
        <Button variant="secondary" onClick={() => setIsOpen(true)}>
          View Details
        </Button>
        {isOpen && (
          <Modal
            {...args}
            isOpen={isOpen}
            onClose={() => {
              setIsOpen(false);
            }}
            iconButtons={{
              closeButton: {
                isVisible: true,
                onClick: () => {
                  setIsOpen(false);
                },
                onKeyDown: (event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    setIsOpen(false);
                  }
                },
                "aria-label": "Close details modal",
              },
            }}
            buttons={{
              primary: {
                children: "Got it",
                onClick: () => {
                  setIsOpen(false);
                },
              },
            }}
          >
            <div className="max-h-96 space-y-6 overflow-y-auto">
              <div>
                <h4 className="mb-2 text-lg font-semibold">Project Overview</h4>
                <p className="mb-4 text-gray-600">
                  This modal demonstrates how content behaves with longer
                  content that may require scrolling.
                </p>
              </div>

              <div className="space-y-4">
                <div className="rounded-md bg-gray-50 p-4">
                  <h5 className="mb-2 font-medium">Section 1: Introduction</h5>
                  <p className="text-sm text-gray-600">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed
                    do eiusmod tempor incididunt ut labore et dolore magna
                    aliqua. Ut enim ad minim veniam, quis nostrud exercitation
                    ullamco laboris nisi ut aliquip ex ea commodo consequat.
                  </p>
                </div>

                <div className="rounded-md bg-gray-50 p-4">
                  <h5 className="mb-2 font-medium">Section 2: Details</h5>
                  <p className="text-sm text-gray-600">
                    Duis aute irure dolor in reprehenderit in voluptate velit
                    esse cillum dolore eu fugiat nulla pariatur. Excepteur sint
                    occaecat cupidatat non proident, sunt in culpa qui officia
                    deserunt mollit anim id est laborum.
                  </p>
                </div>

                <div className="rounded-md bg-gray-50 p-4">
                  <h5 className="mb-2 font-medium">
                    Section 3: Additional Information
                  </h5>
                  <p className="text-sm text-gray-600">
                    Sed ut perspiciatis unde omnis iste natus error sit
                    voluptatem accusantium doloremque laudantium, totam rem
                    aperiam, eaque ipsa quae ab illo inventore veritatis et
                    quasi architecto beatae vitae dicta sunt explicabo.
                  </p>
                </div>

                <div className="rounded-md bg-gray-50 p-4">
                  <h5 className="mb-2 font-medium">Section 4: Conclusion</h5>
                  <p className="text-sm text-gray-600">
                    Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut
                    odit aut fugit, sed quia consequuntur magni dolores eos qui
                    ratione voluptatem sequi nesciunt.
                  </p>
                </div>
              </div>
            </div>
          </Modal>
        )}
      </>
    );
  },
  args: {
    title: "Detailed Information",
  },
};

// Simple Information Modal (No Action Buttons)
export const InformationOnly: Story = {
  render: (args) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
      <>
        <Button variant="tertiary" onClick={() => setIsOpen(true)}>
          Show Info
        </Button>
        {isOpen && (
          <Modal
            {...args}
            isOpen={isOpen}
            onClose={() => {
              setIsOpen(false);
            }}
            iconButtons={{
              closeButton: {
                isVisible: true,
                onClick: () => {
                  setIsOpen(false);
                },
                onKeyDown: (event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    setIsOpen(false);
                  }
                },
                "aria-label": "Close information modal",
              },
            }}
          >
            <div className="space-y-4 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-blue-100">
                <span className="text-2xl">ℹ️</span>
              </div>
              <div>
                <h4 className="mb-2 text-lg font-semibold">Information</h4>
                <p className="text-gray-600">
                  This is an informational modal without action buttons. Users
                  can only close it using the close button or Escape key.
                </p>
              </div>
            </div>
          </Modal>
        )}
      </>
    );
  },
  args: {
    title: "Important Notice",
  },
};
