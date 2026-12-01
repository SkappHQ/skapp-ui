import type { Meta, StoryObj } from "@storybook/react";
import SelectableImageButton from "./SelectableImageButton";
import React, { useState } from "react";
import { fn } from "storybook/test";
import { storyPhotos } from "../../../assets/stories";

// Local placeholder images for the different use cases
const sampleImages = {
  primary: storyPhotos[0],
  portrait1: storyPhotos[1],
  portrait2: storyPhotos[2],
  nature1: storyPhotos[3],
  nature2: storyPhotos[4],
  technology: storyPhotos[5],
  abstract: storyPhotos[0],
};

const meta: Meta<typeof SelectableImageButton> = {
  title: "Components/Atoms/SelectableImageButton",
  component: SelectableImageButton,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "A selectable image button component with optional action buttons (edit/close). The component consists of a main image button that can be selected/deselected and an optional action button overlay. When selected, it shows an accent outline. Uses onSelectionChange callback for state management.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    imageButton: {
      description: "Properties for the main selectable image button",
      control: { type: "object" },
    },
    actionButton: {
      description: "Properties for the action button (edit/close)",
      control: { type: "object" },
    },
  },
  args: {
    imageButton: {
      isSelected: false,
      image: {
        src: sampleImages.primary,
        alt: "Sample image",
      },
      onSelectionChange: (isSelected) => {
        alert(`Image ${isSelected ? "selected" : "deselected"}`);
      },
    },
    actionButton: {
      actionType: "none",
    },
  },
};

export default meta;

type Story = StoryObj<typeof meta>;

// Basic stories
export const Default: Story = {
  render: () => {
    const [isSelected, setIsSelected] = useState(false);

    return (
      <SelectableImageButton
        imageButton={{
          isSelected,
          image: {
            src: sampleImages.primary,
            alt: "Project One",
          },
          onSelectionChange: (selected) => {
            setIsSelected(selected);
          },
        }}
        actionButton={{
          actionType: "none",
        }}
      />
    );
  },
};

export const Selected: Story = {
  render: () => {
    const [isSelected, setIsSelected] = useState(true);

    return (
      <SelectableImageButton
        imageButton={{
          isSelected,
          image: {
            src: sampleImages.primary,
            alt: "Project Two",
          },
          onSelectionChange: (selected) => {
            setIsSelected(selected);
          },
        }}
        actionButton={{
          actionType: "none",
        }}
      />
    );
  },
};

export const WithCloseButton: Story = {
  render: () => {
    const [isSelected, setIsSelected] = useState(false);

    return (
      <SelectableImageButton
        imageButton={{
          isSelected,
          image: {
            src: sampleImages.primary,
            alt: "Project Three",
          },
          onSelectionChange: (selected) => {
            setIsSelected(selected);
          },
        }}
        actionButton={{
          actionType: "close",
          onClick: () => alert("Image got deleted"),
          "aria-label": "Delete Project Three",
        }}
      />
    );
  },
};

export const WithEditButton: Story = {
  render: () => {
    const [isSelected, setIsSelected] = useState(false);

    return (
      <SelectableImageButton
        imageButton={{
          isSelected,
          image: {
            src: sampleImages.primary,
            alt: "Project Four",
          },
          onSelectionChange: (selected) => {
            setIsSelected(selected);
          },
        }}
        actionButton={{
          actionType: "edit",
          onClick: () => alert("Image got edited"),
          "aria-label": "Edit Project Four",
        }}
      />
    );
  },
};

export const SelectedWithClose: Story = {
  render: () => {
    const [isSelected, setIsSelected] = useState(true);

    return (
      <SelectableImageButton
        imageButton={{
          isSelected,
          image: {
            src: sampleImages.primary,
            alt: "Project Five",
          },
          onSelectionChange: (selected) => {
            setIsSelected(selected);
          },
        }}
        actionButton={{
          actionType: "close",
          onClick: () => alert("Image got deleted"),
          "aria-label": "Delete Project Five",
        }}
      />
    );
  },
};

export const SelectedWithEdit: Story = {
  render: () => {
    const [isSelected, setIsSelected] = useState(true);

    return (
      <SelectableImageButton
        imageButton={{
          isSelected,
          image: {
            src: sampleImages.primary,
            alt: "Project Six",
          },
          onSelectionChange: (selected) => {
            setIsSelected(selected);
          },
        }}
        actionButton={{
          actionType: "edit",
          onClick: () => alert("Image got edited"),
          "aria-label": "Edit Project Six",
        }}
      />
    );
  },
};

// Interactive single selection demo
export const InteractiveSingleSelection: Story = {
  render: () => {
    const [selectedImage, setSelectedImage] = useState<string | null>(
      "primary",
    );

    const handleSelectionChange = (imageId: string, isSelected: boolean) => {
      if (isSelected) {
        setSelectedImage(imageId);
      } else {
        setSelectedImage(null);
      }
    };

    const images = [
      { id: "primary", src: sampleImages.primary, alt: "Project One" },
      {
        id: "portrait1",
        src: sampleImages.portrait1,
        alt: "Project Two",
      },
      { id: "nature1", src: sampleImages.nature1, alt: "Project Three" },
      {
        id: "technology",
        src: sampleImages.technology,
        alt: "Project Four",
      },
    ];

    return (
      <div className="grid max-w-md grid-cols-2 gap-4">
        {images.map((image) => (
          <SelectableImageButton
            key={image.id}
            imageButton={{
              isSelected: selectedImage === image.id,
              image: {
                src: image.src,
                alt: image.alt,
              },
              onSelectionChange: (isSelected) =>
                handleSelectionChange(image.id, isSelected),
            }}
            actionButton={{
              actionType: "none",
            }}
          />
        ))}
      </div>
    );
  },
};

// Interactive multiple selection demo
export const InteractiveMultipleSelection: Story = {
  render: () => {
    const [selectedImages, setSelectedImages] = useState<Set<string>>(
      new Set(["primary"]),
    );

    const handleSelectionChange = (imageId: string, isSelected: boolean) => {
      setSelectedImages((prev) => {
        const newSet = new Set(prev);
        if (isSelected) {
          newSet.add(imageId);
        } else {
          newSet.delete(imageId);
        }
        return newSet;
      });
    };

    const handleActionClick = (imageId: string, action: "edit" | "close") => {
      if (action === "close") {
        setSelectedImages((prev) => {
          const newSet = new Set(prev);
          newSet.delete(imageId);
          return newSet;
        });
        alert(`Delete ${imageId}`);
      } else {
        alert(`Edit ${imageId}`);
      }
    };

    const images = [
      {
        id: "primary",
        src: sampleImages.primary,
        alt: "Project One",
        action: "edit" as const,
      },
      {
        id: "portrait1",
        src: sampleImages.portrait1,
        alt: "Project Two",
        action: "close" as const,
      },
      {
        id: "portrait2",
        src: sampleImages.portrait2,
        alt: "Project Three",
        action: "edit" as const,
      },
      {
        id: "nature1",
        src: sampleImages.nature1,
        alt: "Project Four",
        action: "close" as const,
      },
      {
        id: "nature2",
        src: sampleImages.nature2,
        alt: "Project Five",
        action: "edit" as const,
      },
      {
        id: "technology",
        src: sampleImages.technology,
        alt: "Project Six",
        action: "close" as const,
      },
    ];

    return (
      <div className="flex max-w-2xl flex-wrap gap-4">
        {images.map((image) => (
          <SelectableImageButton
            key={image.id}
            imageButton={{
              isSelected: selectedImages.has(image.id),
              image: {
                src: image.src,
                alt: image.alt,
              },
              onSelectionChange: (isSelected) =>
                handleSelectionChange(image.id, isSelected),
            }}
            actionButton={{
              actionType: image.action,
              onClick: () => handleActionClick(image.id, image.action),
              "aria-label":
                image.action === "edit"
                  ? `Edit ${image.alt}`
                  : `Delete ${image.alt}`,
            }}
          />
        ))}
      </div>
    );
  },
};

export const CustomSize: Story = {
  render: () => {
    const [selectedSizes, setSelectedSizes] = useState<Set<string>>(new Set());

    const handleSelectionChange = (sizeId: string, isSelected: boolean) => {
      setSelectedSizes((prev) => {
        const newSet = new Set(prev);
        if (isSelected) {
          newSet.add(sizeId);
        } else {
          newSet.delete(sizeId);
        }
        return newSet;
      });
    };

    const sizes = [
      {
        id: "small",
        label: "Small (56px)",
        wrapperClass: "!h-14",
        imageClass: "!w-14 !h-14",
        buttonClass: "w-4 h-4 -top-[8px] -right-[8px]",
        iconClass: "w-3 h-3",
      },
      {
        id: "regular",
        label: "Regular (72px)",
        wrapperClass: "!h-18",
        imageClass: "!w-18 !h-18",
        buttonClass: "w-6 h-6 -top-[11px] -right-[11px]",
        iconClass: "w-4 h-4",
      },
      {
        id: "large",
        label: "Large (96px)",
        wrapperClass: "!h-24",
        imageClass: "!w-24 !h-24",
        buttonClass: "w-8 h-8 -top-[12px] -right-[12px]",
        iconClass: "w-5 h-5",
      },
    ];

    return (
      <div className="flex flex-col gap-6">
        <h3 className="text-lg font-semibold">Different Sizes</h3>
        <div className="flex items-center gap-8">
          {sizes.map((size) => (
            <div key={size.id} className="flex flex-col items-center gap-2">
              <SelectableImageButton
                wrapperClassname={size.wrapperClass}
                imageButton={{
                  isSelected: selectedSizes.has(size.id),
                  image: {
                    src: sampleImages.abstract,
                    alt: `${size.label} Example`,
                  },
                  onSelectionChange: (selected) =>
                    handleSelectionChange(size.id, selected),
                  className: size.imageClass,
                }}
                actionButton={{
                  actionType: "edit",
                  onClick: () => alert(`${size.label} edit clicked`),
                  "aria-label": `Edit ${size.label} Example`,
                  className: {
                    button: size.buttonClass,
                    icon: size.iconClass,
                  },
                }}
              />
              <span className="text-sm text-gray-600">{size.label}</span>
            </div>
          ))}
        </div>
      </div>
    );
  },
};
