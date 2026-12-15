import type { Meta, StoryObj } from "@storybook/react";
import React, { useEffect, useState } from "react";
import MarketingModal, { MarketingModalSlide } from "./MarketingModal";
import { ButtonV2, ButtonV2Props } from "../../atoms/ButtonV2";
import { storyModalImage } from "../../../assets/stories";

const PLACEHOLDER_STAGE = storyModalImage;

const stageImage = (
  <img
    src={PLACEHOLDER_STAGE}
    alt="Feature preview"
    className="h-full w-full object-cover"
  />
);

const singleSlide: MarketingModalSlide[] = [
  {
    id: "slide-1",
    stage: stageImage,
    tag: "What's New",
    title: "Introducing your new feature",
    body: "One or two short sentences that explain the benefit.",
  },
];

const carouselSlides: MarketingModalSlide[] = [1, 2, 3].map((index) => ({
  id: `slide-${index}`,
  stage: stageImage,
  tag: `${index} of 3`,
  title: `Introducing your new feature ${index}`,
  body: "One or two short sentences that explain the benefit.",
}));

const meta: Meta<typeof MarketingModal> = {
  title: "Components/Molecules/MarketingModal",
  component: MarketingModal,
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "Announcement modal for feature launches and campaigns. Small (553 px) supports Top stage and Text only; Large (1150 px) supports Top stage, Side stage and Full-bleed stage. Passing more than one slide switches to Carousel mode with pagination dots and a Next button.",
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
    isOpen: { control: "boolean" },
    size: { control: { type: "radio" }, options: ["small", "large"] },
    variant: {
      control: { type: "radio" },
      options: ["topStage", "sideStage", "fullBleedStage", "textOnly"],
      description:
        "Side stage and Full-bleed stage are Large only; Text only is Small only. Unsupported combinations fall back to Top stage.",
    },
    showCloseButton: { control: "boolean" },
    backdropVariant: { control: { type: "radio" }, options: ["dark", "blur"] },
    slides: { control: false },
    primaryButton: {
      control: "object",
      description:
        "Primary action. In Carousel mode it shows on the last slide; when omitted, no primary button is shown.",
    },
    secondaryButton: {
      control: "object",
      description:
        "Secondary action. Only shown on large single-slide modals; hidden on small modals and in Carousel mode.",
    },
    labels: {
      control: "object",
      description:
        "Required user-facing strings, passed translated by the consumer: `next`, `close` (close button name), `slides` (pagination group name) and `goToSlide(slideNumber, slideTitle)` (pagination dot name).",
    },
    zIndex: {
      control: "object",
      description:
        "Defaults to backdrop 1350 and modal 1400. A partial override is merged with the defaults.",
    },
    role: { control: { type: "radio" }, options: ["dialog", "alertdialog"] },
    onClose: { action: "closed" },
    onSlideChange: { action: "slideChanged" },
  },
  args: {
    id: "marketing-modal",
    isOpen: true,
    size: "small",
    variant: "topStage",
    showCloseButton: true,
    slides: singleSlide,
    primaryButton: { children: "Try it now" },
    secondaryButton: { children: "Maybe later" },
    labels: {
      next: "Next",
      close: "Close modal",
      slides: "Slides",
      goToSlide: (slideNumber, slideTitle) =>
        `Go to slide ${slideNumber}: ${slideTitle}`,
    },
  },
} satisfies Meta<typeof MarketingModal>;

export default meta;
type Story = StoryObj<typeof meta>;

const Template: Story["render"] = (args) => {
  const [isOpen, setIsOpen] = useState(args.isOpen ?? true);

  useEffect(() => {
    setIsOpen(args.isOpen ?? true);
  }, [args.isOpen]);

  const handleClose = () => {
    setIsOpen(false);
    args.onClose?.();
  };

  const withClose = (button?: ButtonV2Props): ButtonV2Props | undefined =>
    button && {
      ...button,
      onClick: (event) => {
        button.onClick?.(event);
        handleClose();
      },
    };

  return (
    <>
      <ButtonV2 variant="primary" onClick={() => setIsOpen(true)}>
        Open marketing modal
      </ButtonV2>
      <MarketingModal
        {...args}
        isOpen={isOpen}
        onClose={handleClose}
        primaryButton={withClose(args.primaryButton)}
        secondaryButton={withClose(args.secondaryButton)}
      />
    </>
  );
};

export const SmallTopStage: Story = {
  name: "Small – Top stage – Single",
  render: Template,
};

export const SmallTopStageCarousel: Story = {
  name: "Small – Top stage – Carousel",
  render: Template,
  args: { slides: carouselSlides },
};

const TemplateWithoutButtons: Story["render"] = (args) =>
  Template({ ...args, primaryButton: undefined, secondaryButton: undefined });

export const SmallTopStageCarouselNoPrimaryButton: Story = {
  name: "Small – Top stage – Carousel – No primary button",
  render: TemplateWithoutButtons,
  args: { slides: carouselSlides },
};

export const SmallTopStageNoButtons: Story = {
  name: "Small – Top stage – Single – No buttons",
  render: TemplateWithoutButtons,
};

export const SmallTextOnly: Story = {
  name: "Small – Text only – Single",
  render: Template,
  args: { variant: "textOnly" },
};

export const SmallTextOnlyCarousel: Story = {
  name: "Small – Text only – Carousel",
  render: Template,
  args: { variant: "textOnly", slides: carouselSlides },
};

export const LargeTopStage: Story = {
  name: "Large – Top stage – Single",
  render: Template,
  args: {
    size: "large",
    slides: [{ ...singleSlide[0], tag: "New" }],
  },
};

export const LargeSideStage: Story = {
  name: "Large – Side stage – Single",
  render: Template,
  args: {
    size: "large",
    variant: "sideStage",
    slides: [
      {
        ...singleSlide[0],
        tag: "New",
        bullets: [
          { id: "benefit-1", text: "Key benefit one" },
          { id: "benefit-2", text: "Key benefit two" },
        ],
      },
    ],
  },
};

export const LargeFullBleedStage: Story = {
  name: "Large – Full-bleed stage – Single",
  render: Template,
  args: {
    size: "large",
    variant: "fullBleedStage",
    slides: [{ ...singleSlide[0], tag: "New" }],
  },
};

export const LargeTopStageCarousel: Story = {
  name: "Large – Top stage – Carousel",
  render: Template,
  args: { size: "large", slides: carouselSlides },
};

export const LargeSideStageCarousel: Story = {
  name: "Large – Side stage – Carousel",
  render: Template,
  args: { size: "large", variant: "sideStage", slides: carouselSlides },
};

export const LargeFullBleedStageCarousel: Story = {
  name: "Large – Full-bleed stage – Carousel",
  render: Template,
  args: { size: "large", variant: "fullBleedStage", slides: carouselSlides },
};

export const BlurBackdrop: Story = {
  name: "Blur backdrop",
  render: Template,
  args: { size: "large", backdropVariant: "blur" },
};

/**
 * Every user-facing string comes from `labels`, so screen readers announce the
 * consumer's translation: the close button, the pagination group and each dot.
 * Tab moves through the close button, the primary button and the dots; Escape
 * closes the modal; slide changes are announced through a polite live region.
 */
export const Accessibility: Story = {
  name: "Accessibility – translated labels",
  render: Template,
  args: {
    slides: carouselSlides,
    labels: {
      next: "Nästa",
      close: "Stäng",
      slides: "Bilder",
      goToSlide: (slideNumber, slideTitle) =>
        `Gå till bild ${slideNumber}: ${slideTitle}`,
    },
  },
};
