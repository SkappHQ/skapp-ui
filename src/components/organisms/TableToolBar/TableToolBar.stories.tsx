import React, { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import TableToolBar from "./TableToolBar";
import { BoardIcon, ListViewIcon, TableIcon } from "../../../icons";

const meta: Meta<typeof TableToolBar> = {
  title: "Components/Organisms/TableToolBar",
  component: TableToolBar,
  parameters: {
    layout: "padded",
  },
  tags: ["autodocs"],
  argTypes: {
    searchBar: {
      description:
        "Search input config, typed as the InputField molecule's props and spread onto it (value, onChange, placeholder, …).",
      table: { type: { summary: "InputFieldProps" } },
    },
    dropdown: {
      description:
        "Group-by dropdown config, typed as the Dropdown molecule's props and spread onto it (options, value, onChange, placeholder, …).",
      table: { type: { summary: "DropdownProps" } },
    },
    exportButton: {
      description:
        "Export button config, typed as the ButtonV2 atom's props and spread onto it (children, onClick, …).",
      table: { type: { summary: "ButtonV2Props" } },
    },
    filterButton: {
      description:
        "Filter button config, typed as the IconButton atom's props (minus icon, which the toolbar controls) and spread onto it (onClick, aria-label, …).",
      table: { type: { summary: 'Omit<IconButtonProps, "icon">' } },
    },
    viewToggle: {
      description:
        "View toggle config, typed as the ViewToggle molecule's props and spread onto it (options, activeView, onChange, …).",
      table: { type: { summary: "ViewToggleProps" } },
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

const groupByOptions = [
  { id: "1", label: "Status", value: "status" },
  { id: "2", label: "Owner", value: "owner" },
  { id: "3", label: "Priority", value: "priority" },
];

const viewOptions = [
  { value: "kanban", icon: <BoardIcon />, ariaLabel: "Switch to Kanban view" },
  { value: "list", icon: <ListViewIcon />, ariaLabel: "Switch to List view" },
  { value: "table", icon: <TableIcon />, ariaLabel: "Switch to Table view" },
];

export const Default: Story = {
  render: (args) => {
    const [search, setSearch] = useState("");
    const [groupBy, setGroupBy] = useState<string | undefined>(undefined);
    const [activeView, setActiveView] = useState("kanban");

    return (
      <TableToolBar
        {...args}
        searchBar={{
          value: search,
          onChange: (event) => setSearch(event.target.value),
          placeholder: "Search Table Tool Bar",
        }}
        dropdown={{
          options: groupByOptions,
          value: groupBy,

          placeholder: "Group By",
          onChange: (value) => setGroupBy(value),
        }}
        exportButton={{
          children: "Export",
          onClick: () => alert("Export clicked"),
        }}
        filterButton={{
          shape: "square",
          onClick: () => alert("Filter clicked"),
        }}
        viewToggle={{
          options: viewOptions,
          activeView,
          onChange: setActiveView,
        }}
      />
    );
  },
};
