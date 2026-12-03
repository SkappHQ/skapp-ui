import React from "react";

interface RichTextEditorToolbarButtonProps {
  onClick: () => void;
  isActive?: boolean;
  disabled?: boolean;
  children: React.ReactNode;
  title?: string;
  className?: string;
}

const RichTextEditorToolbarButton = React.forwardRef<
  HTMLButtonElement,
  RichTextEditorToolbarButtonProps
>(
  (
    { onClick, isActive = false, disabled = false, children, title, className },
    ref,
  ) => (
    <button
      onClick={onClick}
      disabled={disabled}
      title={title}
      aria-label={title}
      ref={ref}
      className={`flex h-[28px] w-[28px] items-center justify-center ${className || ""}`}
      style={{
        padding: "4px",
        color: isActive ? "#FFFFFF" : "#42526E",
        background: isActive ? "#0052CC" : "transparent",
        border: "none",
        borderRadius: "4px",
        cursor: disabled ? "not-allowed" : "pointer",
        opacity: disabled ? 0.5 : 1,
        transition: "all 0.2s ease",
      }}
      onMouseEnter={(e) => {
        if (!disabled && !isActive) {
          e.currentTarget.style.color = "#172B4D";
          e.currentTarget.style.backgroundColor = "transparent";
        }
      }}
      onMouseLeave={(e) => {
        if (!disabled && !isActive) {
          e.currentTarget.style.color = "#42526E";
          e.currentTarget.style.backgroundColor = "transparent";
        }
      }}
    >
      {children}
    </button>
  ),
);

RichTextEditorToolbarButton.displayName = "RichTextEditorToolbarButton";

export default RichTextEditorToolbarButton;
