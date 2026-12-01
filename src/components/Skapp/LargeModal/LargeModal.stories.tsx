import type { Meta, StoryObj } from "@storybook/react";
import React, { useEffect, useState } from "react";
import LargeModal from "./LargeModal";
import { ButtonV2 } from "../../atoms/ButtonV2";
import { EastArrowIcon } from "../../../icons";
import { storyModalImage, storyModalImageAlt } from "../../../assets/stories";

// Placeholder images for stories
const PLACEHOLDER_IMAGE = storyModalImageAlt;
const PLACEHOLDER_IMAGE_UPGRADE = storyModalImage;

const meta: Meta<typeof LargeModal> = {
  title: "Components/Molecules/LargeModal",
  component: LargeModal,
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "A large two-column modal (65 vw × 70 vh) with an optional image panel on either side, a bold header, body content, and a primary ButtonV2 (lg) action. The close button is anchored 24 px from the top-right corner.",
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
      description: "Bold header text — Inter 700, 24 px",
    },
    content: {
      control: false,
      description: "Body content rendered below the header — Inter 400, 16 px",
    },
    buttons: {
      control: false,
      description:
        "Optional buttons — buttonLeft and buttonRight, each with label, variant, icon, iconPosition, and onClick",
    },
    imagePosition: {
      control: { type: "radio" },
      options: ["left", "right"],
      description: 'Side on which the image is rendered ("left" or "right")',
    },
    image: {
      control: "object",
      description:
        "Optional image content (ReactNode) displayed beside the content, e.g. an <img /> element",
    },
    onClose: {
      action: "closed",
      description: "Called when the modal closes (close button or Escape key)",
    },
    ariaLabel: {
      control: "text",
      description:
        "Accessible name for the dialog; used only when modalHeader is omitted",
    },
  },
  args: {
    isOpen: true,
    modalHeader: "Hi, John!",
    imagePosition: "right",
    backdropVariant: "dark",
  },
} satisfies Meta<typeof LargeModal>;

export default meta;
type Story = StoryObj<typeof meta>;

// ─── Image on the right (onboarding style) ───────────────────────────────────
export const ImageRight: Story = {
  name: "Image Right (Onboarding)",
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
          aria-label="Open large modal with image on right"
        >
          Open Modal — Image Right
        </ButtonV2>

        <LargeModal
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
          image={
            <img
              src={PLACEHOLDER_IMAGE}
              alt="E-signature onboarding illustration"
              className="h-full w-full object-cover"
            />
          }
          imagePosition="right"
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
    imagePosition: "right",
  },
};

// ─── Image on the left (upgrade-to-pro style) ────────────────────────────────
export const ImageLeft: Story = {
  name: "Image Left (Upgrade to Pro)",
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
          aria-label="Open large modal with image on left"
        >
          Open Modal — Image Left
        </ButtonV2>

        <LargeModal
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
          image={
            <img
              src={PLACEHOLDER_IMAGE_UPGRADE}
              alt="Skapp Pro upgrade illustration"
              className="h-full w-full object-cover"
            />
          }
          imagePosition="left"
          content={
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <p>
                Templates let organizations create reusable documents for
                electronic signing, reducing manual effort and speeding up the
                signing process while ensuring consistency and compliance.
              </p>
              <p>
                Experience the full potential of Skapp by upgrading to Skapp
                Pro.
              </p>
            </div>
          }
        />
      </>
    );
  },
  args: {
    isOpen: true,
    modalHeader: "Upgrade to Skapp Pro",
    imagePosition: "left",
  },
};

// ─── No image (content only) ─────────────────────────────────────────────────
export const NoImage: Story = {
  name: "No Image (Content Only)",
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
          aria-label="Open large modal without image"
        >
          Open Modal — No Image
        </ButtonV2>

        <LargeModal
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
              onClick: () => setIsOpen(false),
            },
          }}
          content={
            <p>
              This is a large modal without an image. The content area fills the
              full width of the modal. Use this variant when you only need text
              and an action button.
            </p>
          }
        />
      </>
    );
  },
  args: {
    isOpen: true,
    modalHeader: "Welcome",
    image: undefined,
  },
};
