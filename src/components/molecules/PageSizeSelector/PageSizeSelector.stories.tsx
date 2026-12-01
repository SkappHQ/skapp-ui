import React, { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";

import PageSizeSelector from "./PageSizeSelector";

const meta: Meta<typeof PageSizeSelector> = {
  title: "Components/Molecules/PageSizeSelector",
  component: PageSizeSelector,
  parameters: {
    layout: "padded",
  },
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof meta>;

const PAGE_SIZES = [6, 12, 18, 24, 30];

const Wrapper = ({
  initialValue = 6,
  label = "Results per page:",
  isDisabled = false,
}: {
  initialValue?: number;
  label?: string;
  isDisabled?: boolean;
}) => {
  const [pageSize, setPageSize] = useState(initialValue);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
      <PageSizeSelector
        id="page-size-selector"
        value={pageSize}
        options={PAGE_SIZES}
        onChange={setPageSize}
        label={label}
        isDisabled={isDisabled}
        ariaLabel="Results per page"
      />
    </div>
  );
};

export const Basic: Story = {
  render: () => <Wrapper />,
};
