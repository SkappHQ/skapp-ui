import type { Meta, StoryObj } from "@storybook/react";
import React, { useEffect, useState } from "react";
import SmallModal from "./SmallModal";
import { ButtonV2 } from "../../atoms/ButtonV2";
import { Dropdown } from "../../molecules/Dropdown";
import { EastArrowIcon } from "../../../icons";

const meta: Meta<typeof SmallModal> = {
  title: "Components/Molecules/SmallModal",
  component: SmallModal,
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "A small modal with a bold header, body content, and optional action buttons. The close button is anchored to the top-right corner.",
      },
    },
  },
  decorators: [
    (Story) => (
      <div style={{ minHeight: "100vh", padding: "20px" }}>
        <Story />
      </div>
    ),
  ],
  tags: ["autodocs"],
  argTypes: {
    isOpen: {
      control: "boolean",
      description: "Controls whether the modal is open",
    },
    backdropVariant: {
      control: { type: "radio" },
      options: ["dark", "blur"],
      description:
        'Backdrop style — "dark" for solid overlay, "blur" for frosted-glass effect',
    },
    modalHeader: {
      control: "text",
      description: "Bold header text",
    },
    content: {
      control: false,
      description: "Body content rendered below the header",
    },
    buttons: {
      control: false,
      description:
        "Optional buttons — buttonLeft and buttonRight, each with label, variant, icon, iconPosition, and onClick",
    },
    onClose: {
      action: "closed",
      description: "Called when the modal closes (close button or Escape key)",
    },
  },
  args: {
    isOpen: true,
    modalHeader: "Hi, John!",
    backdropVariant: "dark",
  },
} satisfies Meta<typeof SmallModal>;

export default meta;
type Story = StoryObj<typeof meta>;

// ─── Default ─────────────────────────────────────────────────────────────────
export const Default: Story = {
  name: "Default",
  render: (args) => {
    const [isOpen, setIsOpen] = useState(args.isOpen ?? true);

    useEffect(() => {
      setIsOpen(args.isOpen ?? true);
    }, [args.isOpen]);

    return (
      <>
        <ButtonV2
          variant="primary"
          size="lg"
          onClick={() => setIsOpen(true)}
          aria-label="Open small modal"
        >
          Open Modal
        </ButtonV2>

        <SmallModal
          {...args}
          isOpen={isOpen}
          onClose={() => setIsOpen(false)}
          buttons={{
            buttonLeft: {
              variant: "tertiary",
              children: "Cancel",
              onClick: () => setIsOpen(false),
            },
            buttonRight: {
              variant: "primary",
              children: "Let's get started",
              icon: <EastArrowIcon />,
              iconPosition: "end",
              onClick: () => {
                setIsOpen(false);
                alert("Let's get started!");
              },
            },
          }}
          content={
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <p>
                We&apos;re excited to have you on board. Setting up your digital
                signature is quick and effortless. In just a few steps,
                you&apos;ll be ready to send, sign, and manage documents
                securely — all in one place.
              </p>
              <p>
                Let&apos;s get started and set up your eSign experience in just
                a few clicks.
              </p>
            </div>
          }
        />
      </>
    );
  },
  args: {
    isOpen: true,
    modalHeader: "Hi, John!",
  },
};

// ─── Blur backdrop ────────────────────────────────────────────────────────────
export const BlurBackdrop: Story = {
  name: "Blur Backdrop",
  render: (args) => {
    const [isOpen, setIsOpen] = useState(args.isOpen ?? true);

    useEffect(() => {
      setIsOpen(args.isOpen ?? true);
    }, [args.isOpen]);

    return (
      <>
        <ButtonV2
          variant="secondary"
          size="lg"
          onClick={() => setIsOpen(true)}
          aria-label="Open small modal with blur backdrop"
        >
          Open Modal — Blur Backdrop
        </ButtonV2>

        <SmallModal
          {...args}
          isOpen={isOpen}
          onClose={() => setIsOpen(false)}
          buttons={{
            buttonLeft: {
              variant: "tertiary",
              children: "Maybe later",
              onClick: () => setIsOpen(false),
            },
            buttonRight: {
              variant: "primary",
              children: "Upgrade now",
              icon: <EastArrowIcon />,
              iconPosition: "end",
              onClick: () => {
                setIsOpen(false);
                alert("Upgrade initiated!");
              },
            },
          }}
          content={
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <p>Small modal with blur backdrop</p>
            </div>
          }
        />
      </>
    );
  },
  args: {
    isOpen: true,
    modalHeader: "Upgrade to Skapp Pro",
    backdropVariant: "blur",
  },
};

// ─── With dropdown ───────────────────────────────────────────────────────────
export const WithDropdown: Story = {
  name: "With Dropdown",
  render: (args) => {
    const [isOpen, setIsOpen] = useState(args.isOpen ?? true);
    const [selectedWorkspace, setSelectedWorkspace] = useState("engineering");

    useEffect(() => {
      setIsOpen(args.isOpen ?? true);
    }, [args.isOpen]);

    return (
      <>
        <ButtonV2
          variant="primary"
          size="lg"
          onClick={() => setIsOpen(true)}
          aria-label="Open small modal with dropdown"
        >
          Open Modal - With Dropdown
        </ButtonV2>

        <SmallModal
          {...args}
          isOpen={isOpen}
          onClose={() => setIsOpen(false)}
          buttons={{
            buttonLeft: {
              variant: "tertiary",
              children: "Cancel",
              onClick: () => setIsOpen(false),
            },
            buttonRight: {
              variant: "primary",
              children: "Continue",
              icon: <EastArrowIcon />,
              iconPosition: "end",
              onClick: () => {
                setIsOpen(false);
                alert(`Workspace selected: ${selectedWorkspace}`);
              },
            },
          }}
          content={
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <p>Please select the workspace where you want to set up eSign.</p>
              <Dropdown
                label="Workspace"
                value={selectedWorkspace}
                onChange={(value) => setSelectedWorkspace(value)}
                placeholder="Choose a workspace"
                options={[
                  {
                    id: "engineering",
                    label: "Engineering",
                    value: "engineering",
                  },
                  { id: "product", label: "Product", value: "product" },
                  { id: "sales", label: "Sales", value: "sales" },
                  { id: "support", label: "Support", value: "support" },
                ]}
                width="100%"
                menuWidth="match"
                ariaLabel="Workspace dropdown"
              />
            </div>
          }
        />
      </>
    );
  },
  args: {
    isOpen: true,
    modalHeader: "Choose Workspace",
  },
};

// ─── No buttons ───────────────────────────────────────────────────────────────
export const NoButtons: Story = {
  name: "No Buttons",
  render: (args) => {
    const [isOpen, setIsOpen] = useState(args.isOpen ?? true);

    useEffect(() => {
      setIsOpen(args.isOpen ?? true);
    }, [args.isOpen]);

    return (
      <>
        <ButtonV2
          variant="tertiary"
          size="lg"
          onClick={() => setIsOpen(true)}
          aria-label="Open small modal without buttons"
        >
          Open Modal — No Buttons
        </ButtonV2>

        <SmallModal
          {...args}
          isOpen={isOpen}
          onClose={() => setIsOpen(false)}
          content={
            <p>
              This modal has no action buttons. It can be dismissed using the
              close button in the top-right corner or by pressing Escape.
            </p>
          }
        />
      </>
    );
  },
  args: {
    isOpen: true,
    modalHeader: "Notice",
  },
};

// ─── Custom React Node Header ────────────────────────────────────────────────
export const CustomHeaderNode: Story = {
  name: "Custom Header Node",
  render: (args) => {
    const [isOpen, setIsOpen] = useState(args.isOpen ?? true);

    useEffect(() => {
      setIsOpen(args.isOpen ?? true);
    }, [args.isOpen]);

    return (
      <>
        <ButtonV2
          variant="primary"
          size="lg"
          onClick={() => setIsOpen(true)}
          aria-label="Open small modal with custom header node"
        >
          Open Modal — Custom Header Node
        </ButtonV2>

        <SmallModal
          {...args}
          isOpen={isOpen}
          onClose={() => setIsOpen(false)}
          modalHeaderNode={
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <span
                style={{
                  background: "#4F46E5",
                  color: "#fff",
                  borderRadius: "6px",
                  padding: "2px 8px",
                  fontSize: "12px",
                  fontWeight: 600,
                }}
              >
                NEW
              </span>
              <h1 className="h1">Feature Announcement</h1>
            </div>
          }
          buttons={{
            buttonRight: {
              variant: "primary",
              children: "Got it",
              onClick: () => setIsOpen(false),
            },
          }}
          content={
            <p>
              This modal uses a custom React node as the header, allowing
              badges, icons, or any custom layout in the header area.
            </p>
          }
        />
      </>
    );
  },
  args: {
    isOpen: true,
    modalHeader: "Feature Announcement",
  },
};
