import React from "react";
import { expect, userEvent, within } from "storybook/test";
import type { Meta, StoryObj } from "@storybook/react";
import TextWithIcon from "./TextWithIcon";
import ProjectIcon1 from "../../../icons/ProjectIcon1";
import ProjectIcon2 from "../../../icons/ProjectIcon2";
import ProjectIcon3 from "../../../icons/ProjectIcon3";
import ProjectIcon4 from "../../../icons/ProjectIcon4";
import ProjectIcon5 from "../../../icons/ProjectIcon5";
import ProjectIcon6 from "../../../icons/ProjectIcon6";

const iconMap = {
  ProjectIcon1: <ProjectIcon1 />,
  ProjectIcon2: <ProjectIcon2 />,
  ProjectIcon3: <ProjectIcon3 />,
  ProjectIcon4: <ProjectIcon4 />,
  ProjectIcon5: <ProjectIcon5 />,
  ProjectIcon6: <ProjectIcon6 />,
};

const meta: Meta<typeof TextWithIcon> = {
  title: "Components/Molecules/TextWithIcon",
  component: TextWithIcon,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    projectName: {
      control: "text",
      description: "Name of the project to display",
    },
    icon: {
      options: Object.keys(iconMap),
      mapping: iconMap,
      control: {
        type: "select",
        labels: {
          ProjectIcon1: "Icon 1",
          ProjectIcon2: "Icon 2",
          ProjectIcon3: "Icon 3",
          ProjectIcon4: "Icon 4",
          ProjectIcon5: "Icon 5",
          ProjectIcon6: "Icon 6",
        },
      },
      description: "Select project icon variant",
    },
    ariaLabel: {
      control: "text",
      description: "Accessible label for screen readers",
    },
  },
};

export default meta;
type Story = StoryObj<typeof TextWithIcon>;

export const Default: Story = {
  args: {
    projectName: "Project Nexus",
    // In Storybook controls, we select the key. The `mapping` in argTypes
    // ensures the component receives the actual React element.
    icon: iconMap.ProjectIcon1,
    ariaLabel: "Project Nexus",
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);

    // Ensure args.ariaLabel is defined before using it
    if (!args.ariaLabel) {
      throw new Error("ariaLabel is undefined");
    }
    const container = canvas.getByLabelText(args.ariaLabel);
    await expect(container).toBeInTheDocument();

    // Check that the project name is rendered inside the container.
    const projectNameElement = within(container).getByText(args.projectName);
    await expect(projectNameElement).toBeInTheDocument();

    // Check that an SVG icon is present inside the container.
    const svgIcon = container.querySelector("svg");
    await expect(svgIcon).toBeInTheDocument();
  },
};

export const MultipleExamples: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <TextWithIcon projectName="Project Alpha" icon={iconMap.ProjectIcon1} />
      <TextWithIcon projectName="Project Beta" icon={iconMap.ProjectIcon2} />
      <TextWithIcon projectName="Project Gamma" icon={iconMap.ProjectIcon3} />
      <TextWithIcon projectName="Project Delta" icon={iconMap.ProjectIcon4} />
      <TextWithIcon projectName="Project Epsilon" icon={iconMap.ProjectIcon5} />
      <TextWithIcon projectName="Project Zeta" icon={iconMap.ProjectIcon6} />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    // Verify that all project names are rendered.
    await expect(canvas.getByText("Project Alpha")).toBeInTheDocument();
    await expect(canvas.getByText("Project Beta")).toBeInTheDocument();
    await expect(canvas.getByText("Project Gamma")).toBeInTheDocument();
    await expect(canvas.getByText("Project Delta")).toBeInTheDocument();
    await expect(canvas.getByText("Project Epsilon")).toBeInTheDocument();
    await expect(canvas.getByText("Project Zeta")).toBeInTheDocument();

    // Verify that all six icons are rendered.
    const icons = canvasElement.querySelectorAll("svg");
    await expect(icons.length).toBe(6);
  },
};

export const LongTextWithSpacesTruncation: Story = {
  args: {
    projectName: "Project with a very long name that should be truncated",
    icon: iconMap.ProjectIcon1,
    ariaLabel: "Project with a very long name that should be truncated",
  },
  render: (args) => (
    <div className="w-52 bg-gray-200 rounded-md p-1 pb-0">
      <TextWithIcon {...args} />
    </div>
  ),
};

export const LongTextWithoutSpacesTruncation: Story = {
  args: {
    projectName: "Projectwithaverylongnamethatshouldbetruncated",
    icon: iconMap.ProjectIcon1,
    ariaLabel: "Project with a very long name that should be truncated",
  },
  render: (args) => (
    <div className="w-52 bg-gray-200 rounded-md p-1 pb-0">
      <TextWithIcon {...args} />
    </div>
  ),
};
