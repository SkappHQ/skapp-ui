import React, { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import IconSelector, { IconOption } from "./IconSelector";
import {
  BookIcon,
  AdjacentIcon,
  BugIcon,
  BulbIcon,
  CheckIcon,
  EduIcon,
  MagnifierGlassIcon,
  MountainIcon,
  ParkLockIcon,
  PuzzleIcon,
  ShoppingIcon,
  TaskIcon,
  PeopleSearchIcon,
  AccountIcon,
  DocIcon,
  MailIcon,
  StarIcon,
  SpannerIcon,
} from "../../../icons";

const meta: Meta<typeof IconSelector> = {
  title: "Components/Molecules/IconSelector",
  component: IconSelector,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "An icon selector component that allows users to choose from a predefined set of icons. Features tooltip support, accessibility, and controlled/uncontrolled modes. Similar to ColorSelector but for selecting project icons.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    label: {
      control: { type: "text" },
      description: "Label text for the icon selector",
    },
    caption: {
      control: { type: "text" },
      description: "Caption text displayed below the icon options",
    },
    tooltipContent: {
      control: { type: "text" },
      description: "Content to display in the tooltip",
    },
    tooltipPosition: {
      control: { type: "select" },
      options: ["top", "bottom", "left", "right"],
      description: "Position of the tooltip relative to the info icon",
    },
    selectedIconId: {
      control: { type: "text" },
      description: "ID of the selected icon (controlled mode)",
    },
    disabled: {
      control: { type: "boolean" },
      description: "Whether the icon selector is disabled",
    },
    required: {
      control: { type: "boolean" },
      description: "Whether the icon selector is required",
    },
    onIconChange: {
      action: "iconChanged",
      description: "Callback fired when an icon is selected",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// Default icon set for stories
const defaultIcons: IconOption[] = [
  {
    id: "project1",
    name: "Project Management",
    value: "project-management",
    component: AdjacentIcon,
    backgroundColor: "#DF5CF6",
  },
  {
    id: "project2",
    name: "Bug Tracking",
    value: "bug-tracking",
    component: BugIcon,
    backgroundColor: "#FB7185",
  },
  {
    id: "project3",
    name: "Education",
    value: "education",
    component: EduIcon,
    backgroundColor: "#14B8A6",
  },
  {
    id: "project4",
    name: "Research",
    value: "research",
    component: MagnifierGlassIcon,
    backgroundColor: "#FF4C3B",
  },
  {
    id: "project5",
    name: "Nature Conservation",
    value: "nature-conservation",
    component: MountainIcon,
    backgroundColor: "#15B1CF",
  },
  {
    id: "project6",
    name: "Security and Privacy",
    value: "security-privacy",
    component: ParkLockIcon,
    backgroundColor: "#9463A1",
  },
  {
    id: "project7",
    name: "Collaboration",
    value: "collaboration",
    component: PuzzleIcon,
    backgroundColor: "#E97451",
  },
  {
    id: "project8",
    name: "E-commerce",
    value: "e-commerce",
    component: ShoppingIcon,
    backgroundColor: "#FF6900",
  },
  {
    id: "project9",
    name: "Task Management",
    value: "task-management",
    component: TaskIcon,
    backgroundColor: "#8B5CF6",
  },
  {
    id: "project10",
    name: "Innovation",
    value: "innovation",
    component: BulbIcon,
    backgroundColor: "#696CC5",
  },
  {
    id: "project11",
    name: "People Search",
    value: "people-search",
    component: PeopleSearchIcon,
    backgroundColor: "#00A63E",
  },
  {
    id: "project12",
    name: "Documentation",
    value: "documentation",
    component: BookIcon,
    backgroundColor: "#FB212F",
  },
  {
    id: "project13",
    name: "Verification",
    value: "verification",
    component: CheckIcon,
    backgroundColor: "#48505E",
  },
  {
    id: "project14",
    name: "Account Management",
    value: "account-management",
    component: AccountIcon,
    backgroundColor: "#EAAF69",
  },
  {
    id: "project15",
    name: "File Management",
    value: "file-management",
    component: DocIcon,
    backgroundColor: "#0066CC",
  },
  {
    id: "project16",
    name: "Email Communication",
    value: "email-communication",
    component: MailIcon,
    backgroundColor: "#3BD2FC",
  },
  {
    id: "project17",
    name: "Favorites",
    value: "favorites",
    component: StarIcon,
    backgroundColor: "#E0AC00",
  },
  {
    id: "project18",
    name: "New Project",
    value: "new-project",
    component: SpannerIcon,
    backgroundColor: "#5A66F1",
  },
];

export const Default: Story = {
  args: {
    label: "Icon",
    caption: "Select an icon for your project",
    icons: defaultIcons,
    onIconChange: (icon: IconOption) => {
      alert(`Icon changed to: ${icon.name}`);
    },
  },
};

export const WithTooltip: Story = {
  args: {
    label: "Project Icon",
    caption: "Choose an icon that represents your project",
    tooltipContent:
      "This icon will be used to visually identify your project throughout the interface and can be changed later if needed.",
    tooltipPosition: "top",
    icons: defaultIcons,
    onIconChange: (icon: IconOption) => {
      alert(`Icon changed to: ${icon.name}`);
    },
  },
};

export const Required: Story = {
  args: {
    label: "Icon",
    caption: "This field is required",
    required: true,
    tooltipContent: "Please select an icon to continue",
    icons: defaultIcons,
    onIconChange: (icon: IconOption) => {
      alert(`Icon changed to: ${icon.name}`);
    },
  },
};

export const Disabled: Story = {
  args: {
    label: "Icon",
    caption: "Icon selection is currently disabled",
    disabled: true,
    selectedIconId: "project3",
    icons: defaultIcons,
    onIconChange: (icon: IconOption) => {
      alert(`Icon changed to: ${icon.name}`);
    },
  },
};

export const ControlledMode: Story = {
  render: (args) => {
    const [selectedIconId, setSelectedIconId] = useState<string>("project2");

    const handleIconChange = (icon: IconOption) => {
      setSelectedIconId(icon.id);
      alert(`Icon changed to: ${icon.name}`);
    };

    return (
      <div className="space-y-4">
        <IconSelector
          {...args}
          selectedIconId={selectedIconId}
          onIconChange={handleIconChange}
        />
        <div className="text-secondary-text text-sm">
          Selected icon ID: <strong>{selectedIconId}</strong>
        </div>
      </div>
    );
  },
  args: {
    label: "Controlled Icon Selector",
    caption: "This icon selector is controlled by external state",
    tooltipContent: "The selected icon is managed by the parent component",
    icons: defaultIcons,
  },
};

export const Interactive: Story = {
  render: () => {
    const [selectedIconId, setSelectedIconId] = useState<string | undefined>(
      undefined,
    );

    const handleIconChange = (icon: IconOption) => {
      setSelectedIconId(icon.id);
    };

    const selectedIcon = defaultIcons.find(
      (icon) => icon.id === selectedIconId,
    );

    return (
      <div className="space-y-6 p-6">
        <IconSelector
          label="Choose Your Project Icon"
          caption="Select an icon that best represents your project"
          tooltipContent="This icon will be displayed across the application to identify your project"
          icons={defaultIcons}
          selectedIconId={selectedIconId}
          onIconChange={handleIconChange}
        />

        {selectedIcon && (
          <div className="rounded-lg bg-gray-50 p-4">
            <h3 className="mb-2 text-lg font-semibold">
              Selected Icon Details:
            </h3>
            <div className="flex items-center gap-3">
              <div
                className="flex size-12 items-center justify-center rounded-lg"
                style={{ backgroundColor: selectedIcon.backgroundColor }}
              >
                <selectedIcon.component className="size-8" />
              </div>
              <div>
                <p>
                  <strong>Name:</strong> {selectedIcon.name}
                </p>
                <p>
                  <strong>ID:</strong> {selectedIcon.id}
                </p>
                <p>
                  <strong>Value:</strong> {selectedIcon.value}
                </p>
                <p>
                  <strong>Background:</strong> {selectedIcon.backgroundColor}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  },
};
