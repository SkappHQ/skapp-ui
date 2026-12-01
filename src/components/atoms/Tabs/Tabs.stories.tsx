import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import Tabs from "./Tabs";
import type { TabsProps } from "./Tabs";

const meta: Meta<typeof Tabs> = {
  title: "Components/Molecules/Tabs",
  component: Tabs,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    size: {
      control: { type: "select" },
      options: ["sm", "md", "lg"],
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// Template for interactive stories
const TabsTemplate = (args: TabsProps) => {
  const [activeTab, setActiveTab] = useState(args.activeTabId);

  return <Tabs {...args} activeTabId={activeTab} onTabChange={setActiveTab} />;
};

export const Default: Story = {
  render: TabsTemplate,
  args: {
    tabs: [
      { id: "history", label: "History" },
      { id: "analytics", label: "Analytics" },
      { id: "settings", label: "Settings" },
    ],
    activeTabId: "history",
    size: "md",
    ariaLabel: "Main navigation tabs",
  },
};

export const Small: Story = {
  render: TabsTemplate,
  args: {
    tabs: [
      { id: "tab1", label: "Tab 1" },
      { id: "tab2", label: "Tab 2" },
      { id: "tab3", label: "Tab 3" },
    ],
    activeTabId: "tab1",
    size: "sm",
    ariaLabel: "Small tabs example",
  },
};

export const Large: Story = {
  render: TabsTemplate,
  args: {
    tabs: [
      { id: "overview", label: "Overview" },
      { id: "details", label: "Details" },
      { id: "advanced", label: "Advanced" },
    ],
    activeTabId: "overview",
    size: "lg",
    ariaLabel: "Large tabs example",
  },
};

export const WithDisabledTab: Story = {
  render: TabsTemplate,
  args: {
    tabs: [
      { id: "available", label: "Available" },
      { id: "disabled", label: "Disabled", disabled: true },
      { id: "another", label: "Another" },
    ],
    activeTabId: "available",
    size: "md",
    ariaLabel: "Tabs with disabled tab",
  },
};

export const ManyTabs: Story = {
  render: TabsTemplate,
  args: {
    tabs: [
      { id: "dashboard", label: "Dashboard" },
      { id: "users", label: "Users" },
      { id: "reports", label: "Reports" },
      { id: "settings", label: "Settings" },
      { id: "help", label: "Help" },
      { id: "about", label: "About" },
    ],
    activeTabId: "dashboard",
    size: "md",
    ariaLabel: "Many tabs example",
  },
};
