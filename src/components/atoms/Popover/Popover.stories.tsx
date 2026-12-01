import React, { useState, useEffect } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import Popover from "./Popover";
import { IconButton } from "../IconButton";
import {
  CopyIcon,
  CheckTaskIcon,
  TickIcon,
  ClipboardCheckIcon,
} from "../../../icons";

const meta: Meta<typeof Popover> = {
  title: "Components/Atoms/Popover",
  component: Popover,
  parameters: { layout: "centered" },
  argTypes: {
    side: {
      control: { type: "select" },
      options: ["top", "bottom", "left", "right"],
    },
    open: { control: { type: "boolean" } },
  },
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof meta>;

export const LinkCopied: Story = {
  render: () => {
    const CopyLinkExample = () => {
      const [open, setOpen] = useState(false);

      // Auto-hide the popover a short while after it opens.
      useEffect(() => {
        if (!open) return;
        const timer = setTimeout(() => setOpen(false), 2000);
        return () => clearTimeout(timer);
      }, [open]);

      return (
        <div className="flex items-start justify-center gap-3 p-16">
          <Popover
            side="top"
            open={open}
            content="Link copied"
            className="body3 text-secondary-text px-3 py-2 shadow-lg"
          >
            <IconButton
              shape="rounded"
              variant="tertiary"
              icon={
                open ? (
                  <ClipboardCheckIcon height="16" width="16" fill="black" />
                ) : (
                  <CopyIcon height="14" width="14" />
                )
              }
              aria-label="Copy link"
              onClick={() => setOpen(true)}
            />
          </Popover>
        </div>
      );
    };
    return <CopyLinkExample />;
  },
};

export const AllSides: Story = {
  render: () => (
    <div className="grid grid-cols-2 gap-16 p-24">
      {(["top", "bottom", "left", "right"] as const).map((side) => (
        <div key={side} className="flex items-center justify-center">
          <Popover
            side={side}
            content={`Side: ${side}`}
            className="body3 text-secondary-text rounded-lg px-3 py-2 shadow-lg"
          >
            <span className="body3 bg-tertiary-background text-secondary-text rounded px-3 py-2">
              {side}
            </span>
          </Popover>
        </div>
      ))}
    </div>
  ),
};
