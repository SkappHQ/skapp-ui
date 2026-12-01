import React, { useEffect, useState } from "react";

export type PopoverSide = "top" | "bottom" | "left" | "right";

export interface PopoverProps {
  /** Content rendered inside the anchored card. */
  content: React.ReactNode;
  /** Trigger element the popover is anchored to and wraps. */
  children: React.ReactNode;
  /** Side of the trigger the popover appears on (default: "top"). */
  side?: PopoverSide;
  /** Whether the popover is visible (default: true). */
  open?: boolean;
  /** Additional classes for the floating card. */
  className?: string;
}

const CARD_POSITION: Record<PopoverSide, string> = {
  top: "bottom-full left-1/2 -translate-x-1/2 mb-2",
  bottom: "top-full left-1/2 -translate-x-1/2 mt-2",
  left: "right-full top-1/2 -translate-y-1/2 mr-2",
  right: "left-full top-1/2 -translate-y-1/2 ml-2",
};

const ARROW_POSITION: Record<PopoverSide, string> = {
  top: "top-full left-1/2 -translate-x-1/2",
  bottom: "bottom-full left-1/2 -translate-x-1/2",
  left: "left-full top-1/2 -translate-y-1/2",
  right: "right-full top-1/2 -translate-y-1/2",
};

const ARROW_BORDER: Record<PopoverSide, string> = {
  top: "border-x-transparent border-b-transparent border-t-disabled-text",
  bottom: "border-x-transparent border-t-transparent border-b-disabled-text",
  left: "border-y-transparent border-r-transparent border-l-disabled-text",
  right: "border-y-transparent border-l-transparent border-r-disabled-text",
};

const ARROW_FILL: Record<PopoverSide, string> = {
  top: "top-0 left-1/2 -translate-x-1/2 border-x-transparent border-b-transparent border-t-white",
  bottom:
    "bottom-0 left-1/2 -translate-x-1/2 border-x-transparent border-t-transparent border-b-white",
  left: "left-0 top-1/2 -translate-y-1/2 border-y-transparent border-r-transparent border-l-white",
  right:
    "right-0 top-1/2 -translate-y-1/2 border-y-transparent border-l-transparent border-r-white",
};

const Popover: React.FC<PopoverProps> = ({
  content,
  children,
  side = "top",
  open = true,
  className = "",
}) => {
  const [mounted, setMounted] = useState(open);

  useEffect(() => {
    if (open) setMounted(true);
  }, [open]);

  return (
    <div className="relative inline-block">
      {children}
      {mounted && (
        <div
          role="dialog"
          onTransitionEnd={() => {
            if (!open) setMounted(false);
          }}
          className={`border-disabled-text absolute w-max rounded-md border bg-white transition duration-200 ease-out ${open ? "opacity-100" : "opacity-0"} ${CARD_POSITION[side]} ${className}`}
        >
          {content}
          <span
            aria-hidden="true"
            className={`absolute ${ARROW_POSITION[side]}`}
          >
            <span className={`block h-0 w-0 border-8 ${ARROW_BORDER[side]}`} />
            <span
              className={`absolute h-0 w-0 border-[7px] ${ARROW_FILL[side]}`}
            />
          </span>
        </div>
      )}
    </div>
  );
};

export default Popover;
