import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import SidePanel from "./SidePanel";
import { IconButton, Button } from "../../atoms";
import Checkbox from "../../atoms/Checkbox/Checkbox";
import { MinimizeIcon, MaximizeIcon, SaveIcon, PlusIcon } from "../../../icons";

const meta: Meta<typeof SidePanel> = {
  title: "Components/Molecules/SidePanel",
  component: SidePanel,
  parameters: {
    layout: "fullscreen",
  },
  argTypes: {
    width: {
      control: "select",
      options: ["sm", "md", "lg", "xl", "full"],
    },
    closeOnBackdropClick: {
      control: "boolean",
    },
    animation: {
      control: "select",
      options: ["slide", "fade", "scale"],
      description: "Animation type for the panel",
    },
  },
};

export default meta;
type Story = StoryObj<typeof SidePanel>;

// Template for interactive stories
const Template = (args: any) => {
  const [isOpen, setIsOpen] = useState(false);
  const [panelSize, setPanelSize] = useState(args.width || "lg");

  return (
    <div className="p-4">
      <button
        onClick={() => setIsOpen(true)}
        className="rounded bg-blue-500 px-4 py-2 text-white transition-colors hover:bg-blue-600"
      >
        Open SidePanel
      </button>

      <SidePanel
        {...args}
        isOpen={isOpen}
        width={panelSize}
        onClose={() => setIsOpen(false)}
        headerActions={
          <>
            <IconButton
              icon={<MinimizeIcon />}
              onClick={() => console.log("Minimize clicked")}
              isRounded
              aria-label="Minimize panel"
            />
            <IconButton
              icon={<MaximizeIcon />}
              onClick={() => {
                if (panelSize === "full") {
                  setPanelSize("lg");
                } else {
                  setPanelSize("full");
                }
              }}
              isRounded
              aria-label="Maximize panel"
            />
          </>
        }
      />
    </div>
  );
};

export const Default: Story = {
  render: Template,
  args: {
    header: (
      <h2
        id="SidePanel-title"
        className="font-sans text-2xl font-bold text-gray-800"
      >
        Default SidePanel
      </h2>
    ),
    width: "lg",
    closeOnBackdropClick: true,
    animation: "slide",
    children: (
      <div className="space-y-4">
        <h3 className="text-lg font-semibold">Panel Content</h3>
        <p className="text-gray-600">
          This is a fully reusable SidePanel component with customizable props.
          Action buttons are displayed through the headerActions prop.
        </p>
        <div className="grid gap-4">
          <input
            type="text"
            placeholder="Sample input field"
            className="rounded border border-gray-300 px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
          />
          <textarea
            placeholder="Sample textarea"
            rows={4}
            className="rounded border border-gray-300 px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
          />
          <button className="rounded bg-green-500 px-4 py-2 text-white transition-colors hover:bg-green-600">
            Sample Action Button
          </button>
        </div>
      </div>
    ),
  },
};

export const SmallWidth: Story = {
  render: Template,
  args: {
    header: (
      <h2
        id="SidePanel-title"
        className="font-sans text-2xl font-bold text-gray-800"
      >
        Small SidePanel
      </h2>
    ),
    width: "sm",
    children: (
      <div className="space-y-4">
        <h3 className="text-lg font-semibold">Small Panel</h3>
        <p className="text-gray-600">This panel has a smaller width.</p>
      </div>
    ),
  },
};

export const FullWidth: Story = {
  render: Template,
  args: {
    header: (
      <h2
        id="SidePanel-title"
        className="font-sans text-2xl font-bold text-gray-800"
      >
        Full Width SidePanel
      </h2>
    ),
    width: "full",
    children: (
      <div className="space-y-4">
        <h3 className="text-lg font-semibold">Full Width Panel</h3>
        <p className="text-gray-600">
          This panel takes the full width of the screen.
        </p>
      </div>
    ),
  },
};

export const MinimalControls: Story = {
  render: (args: any) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
      <div className="p-4">
        <button
          onClick={() => setIsOpen(true)}
          className="rounded bg-blue-500 px-4 py-2 text-white transition-colors hover:bg-blue-600"
        >
          Open SidePanel (Minimal Controls)
        </button>

        <SidePanel
          {...args}
          isOpen={isOpen}
          onClose={() => setIsOpen(false)}
          // No headerActions provided - only close button will show
        />
      </div>
    );
  },
  args: {
    header: (
      <h2
        id="SidePanel-title"
        className="font-sans text-2xl font-bold text-gray-800"
      >
        Minimal SidePanel
      </h2>
    ),
    width: "md",
    children: (
      <div className="space-y-4">
        <h3 className="text-lg font-semibold">Minimal Controls</h3>
        <p className="text-gray-600">
          This panel only shows the close button because no headerActions were
          provided.
        </p>
      </div>
    ),
  },
};

export const OnlyMinimizeControl: Story = {
  render: (args: any) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
      <div className="p-4">
        <button
          onClick={() => setIsOpen(true)}
          className="rounded bg-blue-500 px-4 py-2 text-white transition-colors hover:bg-blue-600"
        >
          Open SidePanel (Only Minimize)
        </button>

        <SidePanel
          {...args}
          isOpen={isOpen}
          onClose={() => setIsOpen(false)}
          headerActions={
            <IconButton
              icon={<MinimizeIcon />}
              onClick={() => console.log("Minimize clicked")}
              isRounded
              aria-label="Minimize panel"
            />
          }
        />
      </div>
    );
  },
  args: {
    header: (
      <h2
        id="SidePanel-title"
        className="font-sans text-2xl font-bold text-gray-800"
      >
        Only Minimize Control
      </h2>
    ),
    width: "lg",
    children: (
      <div className="space-y-4">
        <h3 className="text-lg font-semibold">Selective Controls</h3>
        <p className="text-gray-600">
          This panel shows close and minimize buttons only.
        </p>
      </div>
    ),
  },
};

export const OnlyMaximizeControl: Story = {
  render: (args: any) => {
    const [isOpen, setIsOpen] = useState(false);
    const [panelSize, setPanelSize] = useState(args.width || "lg");

    return (
      <div className="p-4">
        <button
          onClick={() => setIsOpen(true)}
          className="rounded bg-blue-500 px-4 py-2 text-white transition-colors hover:bg-blue-600"
        >
          Open SidePanel (Only Maximize)
        </button>

        <SidePanel
          {...args}
          isOpen={isOpen}
          width={panelSize}
          onClose={() => setIsOpen(false)}
          headerActions={
            <IconButton
              icon={<MaximizeIcon />}
              onClick={() => {
                if (panelSize === "full") {
                  setPanelSize("lg");
                } else {
                  setPanelSize("full");
                }
              }}
              isRounded
              aria-label="Maximize panel"
            />
          }
        />
      </div>
    );
  },
  args: {
    header: (
      <h2
        id="SidePanel-title"
        className="font-sans text-2xl font-bold text-gray-800"
      >
        Only Maximize Control
      </h2>
    ),
    width: "lg",
    children: (
      <div className="space-y-4">
        <h3 className="text-lg font-semibold">Selective Controls</h3>
        <p className="text-gray-600">
          This panel shows close and maximize buttons only.
        </p>
      </div>
    ),
  },
};

export const CustomContent: Story = {
  render: Template,
  args: {
    header: (
      <h2
        id="SidePanel-title"
        className="font-sans text-2xl font-bold text-gray-800"
      >
        Custom Content Example
      </h2>
    ),
    width: "lg",
    children: (
      <div className="space-y-6">
        <div>
          <h3 className="mb-2 text-lg font-semibold">Form Example</h3>
          <form className="space-y-4">
            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700">
                Project Name
              </label>
              <input
                type="text"
                className="w-full rounded border border-gray-300 px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                placeholder="Enter project name"
              />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700">
                Description
              </label>
              <textarea
                rows={3}
                className="w-full rounded border border-gray-300 px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                placeholder="Enter description"
              />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700">
                Priority
              </label>
              <select className="w-full rounded border border-gray-300 px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none">
                <option>Low</option>
                <option>Medium</option>
                <option>High</option>
              </select>
            </div>
            <div className="flex gap-2 pt-4">
              <button
                type="submit"
                className="rounded bg-blue-500 px-4 py-2 text-white transition-colors hover:bg-blue-600"
              >
                Save
              </button>
              <button
                type="button"
                className="rounded bg-gray-500 px-4 py-2 text-white transition-colors hover:bg-gray-600"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    ),
  },
};

export const CustomHeader: Story = {
  render: Template,
  args: {
    header: (
      <div className="flex w-full items-center justify-between">
        <div className="flex items-center gap-3">
          <h2
            id="SidePanel-title"
            className="font-sans text-2xl font-bold text-gray-800"
          >
            Project Details
          </h2>
          <span className="rounded-full bg-green-100 px-2 py-1 text-xs text-green-800">
            Active
          </span>
        </div>
        <div className="flex items-center gap-2">
          <IconButton
            icon={<SaveIcon />}
            onClick={() => console.log("Save clicked")}
            isRounded
            aria-label="Save changes"
          />
        </div>
      </div>
    ),
    width: "lg",
    children: (
      <div className="space-y-6">
        <div>
          <h3 className="mb-2 text-lg font-semibold">Custom Header Example</h3>
          <p className="text-gray-600">
            This example shows how you can pass custom header content including
            titles, badges, and how action buttons are now handled through the
            headerActions prop for better flexibility.
          </p>
        </div>
      </div>
    ),
  },
};

export const MultipleHeaderActions: Story = {
  render: (args: any) => {
    const [isOpen, setIsOpen] = useState(false);
    const [panelSize, setPanelSize] = useState(args.width || "lg");

    return (
      <div className="p-4">
        <button
          onClick={() => setIsOpen(true)}
          className="rounded bg-blue-500 px-4 py-2 text-white transition-colors hover:bg-blue-600"
        >
          Open SidePanel (Multiple Actions)
        </button>

        <SidePanel
          {...args}
          isOpen={isOpen}
          width={panelSize}
          onClose={() => setIsOpen(false)}
          headerActions={
            <>
              <IconButton
                icon={<SaveIcon />}
                onClick={() => console.log("Save clicked")}
                isRounded
                aria-label="Save changes"
              />
              <IconButton
                icon={<MinimizeIcon />}
                onClick={() => console.log("Minimize clicked")}
                isRounded
                aria-label="Minimize panel"
              />
              <IconButton
                icon={<MaximizeIcon />}
                onClick={() => {
                  if (panelSize === "full") {
                    setPanelSize("lg");
                  } else {
                    setPanelSize("full");
                  }
                }}
                isRounded
                aria-label="Maximize panel"
              />
            </>
          }
        />
      </div>
    );
  },
  args: {
    header: (
      <h2
        id="SidePanel-title"
        className="font-sans text-2xl font-bold text-gray-800"
      >
        Multiple Header Actions
      </h2>
    ),
    width: "lg",
    children: (
      <div className="space-y-4">
        <h3 className="text-lg font-semibold">Multiple Actions</h3>
        <p className="text-gray-600">
          This panel demonstrates how you can add multiple action buttons
          through the headerActions prop - Save, Minimize, and Maximize.
        </p>
      </div>
    ),
  },
};

export const NoHeader: Story = {
  render: Template,
  args: {
    // No header prop provided - should use default fallback
    width: "md",
    children: (
      <div className="space-y-4">
        <h3 className="text-lg font-semibold">No Header Content</h3>
        <p className="text-gray-600">
          This panel demonstrates the default header fallback when no header
          prop is provided. The headerActions prop allows flexible action button
          configuration.
        </p>
      </div>
    ),
  },
};

// Animation Stories
export const SlideAnimation: Story = {
  render: Template,
  args: {
    header: (
      <h2
        id="SidePanel-title"
        className="font-sans text-2xl font-bold text-gray-800"
      >
        Slide Animation
      </h2>
    ),
    width: "lg",
    animation: "slide",
    children: (
      <div className="space-y-4">
        <h3 className="text-lg font-semibold">Slide In/Out Animation</h3>
        <p className="text-gray-600">
          This panel slides in from the right and slides out to the right when
          closed. This is the default animation behavior.
        </p>
        <div className="rounded bg-blue-50 p-4">
          <p className="text-sm text-blue-800">
            <strong>Animation:</strong> slide
          </p>
          <p className="text-sm text-blue-700">
            Uses transform translate-x with opacity transition for smooth
            sliding effect.
          </p>
        </div>
      </div>
    ),
  },
};

export const FadeAnimation: Story = {
  render: Template,
  args: {
    header: (
      <h2
        id="SidePanel-title"
        className="font-sans text-2xl font-bold text-gray-800"
      >
        Fade Animation
      </h2>
    ),
    width: "lg",
    animation: "fade",
    children: (
      <div className="space-y-4">
        <h3 className="text-lg font-semibold">Fade In/Out Animation</h3>
        <p className="text-gray-600">
          This panel fades in and out smoothly without any sliding or scaling
          effects. Perfect for subtle, non-intrusive panel transitions.
        </p>
        <div className="rounded bg-green-50 p-4">
          <p className="text-sm text-green-800">
            <strong>Animation:</strong> fade
          </p>
          <p className="text-sm text-green-700">
            Uses only opacity transition for a simple fade effect.
          </p>
        </div>
      </div>
    ),
  },
};

export const ScaleAnimation: Story = {
  render: Template,
  args: {
    header: (
      <h2
        id="SidePanel-title"
        className="font-sans text-2xl font-bold text-gray-800"
      >
        Scale Animation
      </h2>
    ),
    width: "lg",
    animation: "scale",
    children: (
      <div className="space-y-4">
        <h3 className="text-lg font-semibold">Scale In/Out Animation</h3>
        <p className="text-gray-600">
          This panel scales up from 95% to 100% while fading in, and scales down
          while fading out. Creates a modern, subtle growth effect.
        </p>
        <div className="rounded bg-purple-50 p-4">
          <p className="text-sm text-purple-800">
            <strong>Animation:</strong> scale
          </p>
          <p className="text-sm text-purple-700">
            Uses transform scale with opacity transition for a modern appearance
            effect.
          </p>
        </div>
      </div>
    ),
  },
};

// Animation Comparison Story
export const AnimationComparison: Story = {
  render: () => {
    const [slideOpen, setSlideOpen] = useState(false);
    const [fadeOpen, setFadeOpen] = useState(false);
    const [scaleOpen, setScaleOpen] = useState(false);

    return (
      <div className="space-y-4 p-4">
        <h2 className="text-xl font-bold">Animation Comparison</h2>
        <p className="mb-4 text-gray-600">
          Click each button to see the different animation styles in action.
        </p>

        <div className="flex flex-wrap gap-4">
          <button
            onClick={() => setSlideOpen(true)}
            className="rounded bg-blue-500 px-4 py-2 text-white transition-colors hover:bg-blue-600"
          >
            Slide Animation
          </button>
          <button
            onClick={() => setFadeOpen(true)}
            className="rounded bg-green-500 px-4 py-2 text-white transition-colors hover:bg-green-600"
          >
            Fade Animation
          </button>
          <button
            onClick={() => setScaleOpen(true)}
            className="rounded bg-purple-500 px-4 py-2 text-white transition-colors hover:bg-purple-600"
          >
            Scale Animation
          </button>
        </div>

        {/* Slide Panel */}
        <SidePanel
          isOpen={slideOpen}
          onClose={() => setSlideOpen(false)}
          animation="slide"
          header={
            <h3 className="font-sans text-xl font-bold text-gray-800">
              Slide Animation
            </h3>
          }
          width="md"
        >
          <div className="space-y-4">
            <p className="text-gray-600">Sliding from the right side</p>
            <div className="rounded bg-blue-50 p-3">
              <p className="text-sm text-blue-800">Animation: slide</p>
            </div>
          </div>
        </SidePanel>

        {/* Fade Panel */}
        <SidePanel
          isOpen={fadeOpen}
          onClose={() => setFadeOpen(false)}
          animation="fade"
          header={
            <h3 className="font-sans text-xl font-bold text-gray-800">
              Fade Animation
            </h3>
          }
          width="md"
        >
          <div className="space-y-4">
            <p className="text-gray-600">Smooth fade in/out effect</p>
            <div className="rounded bg-green-50 p-3">
              <p className="text-sm text-green-800">Animation: fade</p>
            </div>
          </div>
        </SidePanel>

        {/* Scale Panel */}
        <SidePanel
          isOpen={scaleOpen}
          onClose={() => setScaleOpen(false)}
          animation="scale"
          header={
            <h3 className="font-sans text-xl font-bold text-gray-800">
              Scale Animation
            </h3>
          }
          width="md"
        >
          <div className="space-y-4">
            <p className="text-gray-600">Scaling up with fade effect</p>
            <div className="rounded bg-purple-50 p-3">
              <p className="text-sm text-purple-800">Animation: scale</p>
            </div>
          </div>
        </SidePanel>
      </div>
    );
  },
};

export const WithFooter: Story = {
  render: Template,
  args: {
    header: (
      <h2
        id="SidePanel-title"
        className="font-sans text-2xl font-bold text-gray-800"
      >
        SidePanel with Footer
      </h2>
    ),
    width: "lg",
    closeOnBackdropClick: true,
    animation: "slide",
    children: (
      <div className="space-y-6">
        <h3 className="text-lg font-semibold">Create New Item</h3>
        <p className="text-gray-600">
          Fill out the comprehensive form below to create a new item. The footer
          contains action buttons and remains fixed at the bottom while you
          scroll through the content.
        </p>

        <div className="grid gap-6">
          {/* Basic Information Section */}
          <div className="space-y-4">
            <h4 className="text-md font-medium text-gray-800">
              Basic Information
            </h4>
            <input
              type="text"
              placeholder="Item name *"
              className="w-full rounded border border-gray-300 px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
            <textarea
              placeholder="Item description *"
              rows={4}
              className="w-full rounded border border-gray-300 px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
            <select className="w-full rounded border border-gray-300 px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none">
              <option value="">Select category *</option>
              <option value="category1">Software Development</option>
              <option value="category2">Design & UX</option>
              <option value="category3">Marketing</option>
              <option value="category4">Research</option>
            </select>
          </div>

          {/* Additional Details Section */}
          <div className="space-y-4">
            <h4 className="text-md font-medium text-gray-800">
              Additional Details
            </h4>
            <input
              type="text"
              placeholder="Project code"
              className="w-full rounded border border-gray-300 px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
            <input
              type="date"
              placeholder="Start date"
              className="w-full rounded border border-gray-300 px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
            <input
              type="date"
              placeholder="End date"
              className="w-full rounded border border-gray-300 px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
            <select className="w-full rounded border border-gray-300 px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none">
              <option value="">Priority Level</option>
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
              <option value="urgent">Urgent</option>
            </select>
          </div>

          {/* Assignment Section */}
          <div className="space-y-4">
            <h4 className="text-md font-medium text-gray-800">Assignment</h4>
            <input
              type="text"
              placeholder="Assigned to"
              className="w-full rounded border border-gray-300 px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
            <input
              type="text"
              placeholder="Team lead"
              className="w-full rounded border border-gray-300 px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
            <select className="w-full rounded border border-gray-300 px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none">
              <option value="">Department</option>
              <option value="engineering">Engineering</option>
              <option value="design">Design</option>
              <option value="product">Product</option>
              <option value="marketing">Marketing</option>
            </select>
          </div>

          {/* Budget Section */}
          <div className="space-y-4">
            <h4 className="text-md font-medium text-gray-800">
              Budget & Resources
            </h4>
            <input
              type="number"
              placeholder="Estimated budget"
              className="w-full rounded border border-gray-300 px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
            <input
              type="number"
              placeholder="Estimated hours"
              className="w-full rounded border border-gray-300 px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
            <textarea
              placeholder="Required resources and tools"
              rows={3}
              className="w-full rounded border border-gray-300 px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>

          {/* Notes Section */}
          <div className="space-y-4">
            <h4 className="text-md font-medium text-gray-800">
              Additional Notes
            </h4>
            <textarea
              placeholder="Special requirements or considerations"
              rows={4}
              className="w-full rounded border border-gray-300 px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
            <textarea
              placeholder="Success criteria and acceptance criteria"
              rows={4}
              className="w-full rounded border border-gray-300 px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>

          {/* Tags Section */}
          <div className="space-y-4">
            <h4 className="text-md font-medium text-gray-800">Tags & Labels</h4>
            <input
              type="text"
              placeholder="Add tags (comma separated)"
              className="w-full rounded border border-gray-300 px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
            <select className="w-full rounded border border-gray-300 px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none">
              <option value="">Status</option>
              <option value="draft">Draft</option>
              <option value="review">Under Review</option>
              <option value="approved">Approved</option>
              <option value="active">Active</option>
            </select>
          </div>

          {/* Footer note */}
          <div className="rounded-lg bg-blue-50 p-4">
            <p className="text-sm text-blue-800">
              <strong>Notice:</strong> Scroll down to see more content. The
              footer with the "Create item" button remains fixed at the bottom
              of the panel for easy access.
            </p>
          </div>
        </div>
      </div>
    ),
    footer: (
      <div className="flex w-full items-center justify-between">
        <div className="flex items-center justify-start">
          <div className="flex items-center justify-start gap-3">
            <Checkbox
              id="create-another"
              checked={false}
              onChange={() => console.log("Create another checkbox changed")}
              label="Create another"
            />
          </div>
        </div>
        <div className="flex items-center justify-end gap-4">
          <Button
            variant="primary"
            size="md"
            icon={<PlusIcon />}
            iconPosition="end"
            onClick={() => console.log("Create item clicked")}
            className="w-40"
          >
            Create item
          </Button>
        </div>
      </div>
    ),
  },
};
