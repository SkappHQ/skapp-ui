import React, { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import Toast, { ToastProps, ToastType } from "./Toast";

const meta: Meta<ToastProps> = {
  title: "Components/Molecules/Toast",
  component: Toast,
  tags: ["autodocs"],
  argTypes: {
    toastType: {
      control: "select",
      options: Object.values(ToastType),
    },
    hasIcon: {
      control: "boolean",
    },
    isOpen: {
      control: "boolean",
    },
    autoHideDuration: {
      control: "number",
    },
    closeButtonAriaLabel: {
      control: "text",
    },
  },
};
export default meta;
type Story = StoryObj<ToastProps>;

const baseArgs = {
  isOpen: true,
  title: "Toast Title",
  description: "This is a toast message.",
  autoHideDuration: 5000,
};

export const Success: Story = {
  args: {
    ...baseArgs,
    toastType: ToastType.SUCCESS,
  },
  render: (args) => (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "10vh",
      }}
    >
      <Toast {...args} />
    </div>
  ),
};

export const Warning: Story = {
  args: {
    ...baseArgs,
    toastType: ToastType.WARN,
  },
  render: (args) => (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "10vh",
      }}
    >
      <Toast {...args} />
    </div>
  ),
};

export const Error: Story = {
  args: {
    ...baseArgs,
    toastType: ToastType.ERROR,
  },
  render: (args) => (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "10vh",
      }}
    >
      <Toast {...args} />
    </div>
  ),
};

export const Info: Story = {
  args: {
    ...baseArgs,
    toastType: ToastType.INFO,
  },
  render: (args) => (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "10vh",
      }}
    >
      <Toast {...args} />
    </div>
  ),
};

// Interactive Stories
const InteractiveToast = ({
  toastType,
  title,
  description,
}: {
  toastType: ToastType;
  title: string;
  description: string;
}) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleShowToast = () => {
    setIsOpen(true);
  };

  const handleCloseToast = () => {
    setIsOpen(false);
  };

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "20px",
        minHeight: "30vh",
        padding: "20px",
      }}
    >
      <button
        onClick={handleShowToast}
        style={{
          padding: "10px 20px",
          backgroundColor: "#007bff",
          color: "white",
          border: "none",
          borderRadius: "4px",
          cursor: "pointer",
          fontSize: "14px",
        }}
      >
        Show Toast
      </button>
      <Toast
        isOpen={isOpen}
        onClose={handleCloseToast}
        title={title}
        description={description}
        toastType={toastType}
        autoHideDuration={0} // Disable auto-hide for better control
        closeButtonAriaLabel="Close toast"
      />
    </div>
  );
};

export const InteractiveSuccess: Story = {
  render: () => (
    <InteractiveToast
      toastType={ToastType.SUCCESS}
      title="Success!"
      description="Operation completed successfully."
    />
  ),
};

export const AutoCloseDemo: Story = {
  render: () => {
    const [isOpen, setIsOpen] = useState(false);

    const handleShowToast = () => {
      setIsOpen(true);
    };

    const handleCloseToast = () => {
      setIsOpen(false);
    };

    return (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "20px",
          minHeight: "30vh",
          padding: "20px",
        }}
      >
        <button
          onClick={handleShowToast}
          style={{
            padding: "10px 20px",
            backgroundColor: "#28a745",
            color: "white",
            border: "none",
            borderRadius: "4px",
            cursor: "pointer",
            fontSize: "14px",
          }}
        >
          Show Auto-Close Toast (3s)
        </button>
        <Toast
          isOpen={isOpen}
          onClose={handleCloseToast}
          title="Auto-Close Toast"
          description="This toast will automatically close after 3 seconds."
          toastType={ToastType.SUCCESS}
          autoHideDuration={3000}
          closeButtonAriaLabel="Close auto-close toast"
        />
      </div>
    );
  },
};

export const ToastWithLink: Story = {
  args: {
    ...baseArgs,
    toastType: ToastType.SUCCESS,
    actionLink: {
      text: "Test Click",
      href: "https://example.com",
      onNewTab: true,
      ariaLabel: "Test Click Story Link",
    },
  },
  render: (args) => (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "10vh",
      }}
    >
      <Toast {...args} />
    </div>
  ),
};

export const ToastWithOnLinkClick: Story = {
  args: {
    ...baseArgs,
    toastType: ToastType.SUCCESS,
    actionLink: {
      text: "Test Click",
      ariaLabel: "Test Click Story Link",
      onClick: () => alert("Link clicked!"),
    },
  },
  render: (args) => (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "10vh",
      }}
    >
      <Toast {...args} />
    </div>
  ),
};
