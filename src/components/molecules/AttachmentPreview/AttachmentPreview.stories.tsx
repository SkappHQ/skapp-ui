import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { AttachmentPreview } from "./index";
import { storyPhotos, storyPreview } from "../../../assets/stories";

const sampleImages = {
  document: storyPhotos[1],
  photo: storyPhotos[2],
  design: storyPhotos[3],
  chart: storyPhotos[4],
  placeholder: storyPreview,
};

const meta: Meta<typeof AttachmentPreview> = {
  title: "Components/Molecules/AttachmentPreview",
  component: AttachmentPreview,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "A preview component for displaying file attachments with an image thumbnail and filename. Supports customizable dimensions, click interactions, and accessibility features.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    title: {
      control: { type: "text" },
      description: "The title text displayed above the attachment",
    },
    imageSrc: {
      control: { type: "text" },
      description: "The source URL of the image",
    },
    imageAlt: {
      control: { type: "text" },
      description: "Alt text for the image for accessibility",
    },
    fileName: {
      control: { type: "text" },
      description: "The filename to display below the image",
    },
    imageWidth: {
      control: { type: "select" },
      options: ["w-32", "w-40", "w-48", "w-56", "w-64"],
      description: "Tailwind CSS width class for the image",
    },
    imageHeight: {
      control: { type: "select" },
      options: ["h-24", "h-28", "h-32", "h-36", "h-40"],
      description: "Tailwind CSS height class for the image",
    },
    className: {
      control: { type: "text" },
      description: "Additional CSS classes for the container",
    },
    onClick: {
      action: "clicked",
      description: "Callback function when attachment is clicked",
    },
  },
  args: {
    imageSrc: sampleImages.placeholder,
    fileName: "Document.pdf",
  },
} satisfies Meta<typeof AttachmentPreview>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    title: "Attachments",
    imageSrc: sampleImages.placeholder,
    fileName: "Document.pdf",
    imageAlt: "Document preview",
  },
};

export const Clickable: Story = {
  args: {
    title: "Interactive Attachment",
    imageSrc: sampleImages.chart,
    fileName: "Interactive_Chart.png",
    imageAlt: "Interactive chart preview",
    onClick: () => alert("Attachment clicked!"),
  },
};

export const MultipleAttachments: Story = {
  render: () => (
    <div className="flex flex-wrap gap-4">
      <AttachmentPreview
        title="Documents"
        imageSrc={sampleImages.document}
        fileName="Report.pdf"
        imageAlt="Report document"
        ariaLabel="Open report document"
        onClick={() => alert("Report.pdf clicked!")}
      />
      <AttachmentPreview
        title="Images"
        imageSrc={sampleImages.photo}
        fileName="Photo.jpg"
        imageAlt="Landscape photo"
        ariaLabel="Open landscape photo"
        onClick={() => alert("Photo.jpg clicked!")}
      />
      <AttachmentPreview
        title="Designs"
        imageSrc={sampleImages.design}
        fileName="Mockup.png"
        imageAlt="Design mockup"
        ariaLabel="Open design mockup"
        onClick={() => alert("Mockup.png clicked!")}
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Example showing multiple interactive attachment previews that support keyboard navigation. Use Tab to navigate between attachments and Enter/Space to activate them.",
      },
    },
  },
};

export const MixedInteractivity: Story = {
  render: () => (
    <div className="space-y-6">
      <div>
        <h3 className="mb-2 text-sm font-medium text-gray-700">
          Interactive Attachments (keyboard accessible)
        </h3>
        <div className="flex flex-wrap gap-4">
          <AttachmentPreview
            title="Clickable"
            imageSrc={sampleImages.document}
            fileName="Interactive.pdf"
            imageAlt="Interactive document"
            ariaLabel="Open interactive document"
            onClick={() => alert("Interactive document clicked!")}
          />
          <AttachmentPreview
            title="Clickable"
            imageSrc={sampleImages.photo}
            fileName="Interactive.jpg"
            imageAlt="Interactive image"
            ariaLabel="Open interactive image"
            onClick={() => alert("Interactive image clicked!")}
          />
        </div>
      </div>
      <div>
        <h3 className="mb-2 text-sm font-medium text-gray-700">
          Display Only (not keyboard accessible)
        </h3>
        <div className="flex flex-wrap gap-4">
          <AttachmentPreview
            title="Display Only"
            imageSrc={sampleImages.design}
            fileName="ReadOnly.png"
            imageAlt="Read-only design"
          />
          <AttachmentPreview
            title="Display Only"
            imageSrc={sampleImages.chart}
            fileName="ReadOnly.pdf"
            imageAlt="Read-only chart"
          />
        </div>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Comparison showing interactive vs non-interactive attachments. Only attachments with onClick handlers are keyboard accessible and focusable.",
      },
    },
  },
};
