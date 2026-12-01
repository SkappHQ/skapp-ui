import React, { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";

import { Pagination } from "./index";

const meta: Meta<typeof Pagination> = {
  title: "Components/Molecules/Pagination",
  component: Pagination,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof meta>;

// ============================================================================
// Basic Pagination (10 pages)
// ============================================================================

export const Basic: Story = {
  render: () => {
    const [page, setPage] = useState(0);
    return (
      <div
        style={{
          padding: "20px",
          backgroundColor: "#f9fafb",
          borderRadius: "8px",
        }}
      >
        <Pagination
          totalPages={5}
          currentPage={page}
          onChange={setPage}
        />
      </div>
    );
  },
};

// ============================================================================
// Large Number of Pages (with ellipsis)
// ============================================================================

export const LargePageCount: Story = {
  render: () => {
    const [page, setPage] = useState(3);
    return (
      <div
        style={{
          padding: "20px",
          backgroundColor: "#f9fafb",
          borderRadius: "8px",
        }}
      >
        <Pagination
          totalPages={100}
          currentPage={page}
          onChange={setPage}
        />
      </div>
    );
  },
};

// ============================================================================
// First Page (Previous disabled)
// ============================================================================

export const FirstPage: Story = {
  render: () => {
    const [page, setPage] = useState(0);
    return (
      <div
        style={{
          padding: "20px",
          backgroundColor: "#f9fafb",
          borderRadius: "8px",
        }}
      >
        <Pagination
          totalPages={8}
          currentPage={page}
          onChange={setPage}
        />
      </div>
    );
  },
};

// ============================================================================
// Last Page (Next disabled)
// ============================================================================

export const LastPage: Story = {
  render: () => {
    const [page, setPage] = useState(9);
    return (
      <div
        style={{
          padding: "20px",
          backgroundColor: "#f9fafb",
          borderRadius: "8px",
        }}
      >
        <Pagination
          totalPages={10}
          currentPage={page}
          onChange={setPage}
        />
      </div>
    );
  },
};

// ============================================================================
// Disabled State
// ============================================================================

export const Disabled: Story = {
  render: () => {
    const [page, setPage] = useState(5);
    return (
      <div
        style={{
          padding: "20px",
          backgroundColor: "#f9fafb",
          borderRadius: "8px",
        }}
      >
        <Pagination
          totalPages={10}
          currentPage={page}
          onChange={setPage}
          isDisabled={true}
        />
      </div>
    );
  },
};

// ============================================================================
// Small Page Count (no ellipsis)
// ============================================================================

export const SmallPageCount: Story = {
  render: () => {
    const [page, setPage] = useState(0);
    return (
      <div
        style={{
          padding: "20px",
          backgroundColor: "#f9fafb",
          borderRadius: "8px",
        }}
      >
        <Pagination
          totalPages={5}
          currentPage={page}
          onChange={setPage}
        />
      </div>
    );
  },
};
