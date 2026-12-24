import React, { useState, useRef } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import Popper from "./Popper";
import Button from "../../atoms/Button/Button";

const meta: Meta<typeof Popper> = {
  title: "Components/Molecules/Popper",
  component: Popper,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "A flexible popper component for positioning content relative to an anchor element. Supports multiple positions, auto-flipping, click-away handling, keyboard navigation, and ARIA attributes for accessibility. Automatically handles scroll, resize, and focus management.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    position: {
      control: { type: "select" },
      options: [
        "bottom",
        "bottom-start",
        "bottom-end",
        "top",
        "top-start",
        "top-end",
        "left",
        "left-start",
        "left-end",
        "right",
        "right-start",
        "right-end",
      ],
      description: "Position of the popper relative to the anchor element",
    },
    isFlip: {
      control: { type: "boolean" },
      description: "Whether to flip the popper when it overflows the viewport",
    },
    timeout: {
      control: { type: "number" },
      description: "Transition duration in milliseconds",
    },
    ariaRole: {
      control: { type: "text" },
      description: "ARIA role for accessibility",
    },
    disableAutoFocus: {
      control: { type: "boolean" },
      description:
        "Disable automatic focus of the first focusable element inside the popper when it opens",
    },
    onOpened: {
      action: "opened",
      description:
        "Called once the popper is open and positioned, i.e. when its content becomes focusable",
    },
    hasArrow: {
      control: { type: "boolean" },
      description:
        "Show an arrow pointing at the anchor element. Put the border and background in `wrapperClassName`",
    },
  },
};

export default meta;
type Story = StoryObj<typeof Popper>;

type PopperPositionType =
  | "bottom"
  | "bottom-start"
  | "bottom-end"
  | "top"
  | "top-start"
  | "top-end"
  | "left"
  | "left-start"
  | "left-end"
  | "right"
  | "right-start"
  | "right-end";

const AllPositionsWrapper = () => {
  const positions: PopperPositionType[] = [
    "top-start",
    "top",
    "top-end",
    "left-start",
    "left",
    "left-end",
    "right-start",
    "right",
    "right-end",
    "bottom-start",
    "bottom",
    "bottom-end",
  ];

  const [openPositions, setOpenPositions] = useState<{
    [key: string]: boolean;
  }>({});
  const anchorRefs = useRef<{ [key: string]: HTMLDivElement | null }>({});

  const togglePopper = (position: string) => {
    setOpenPositions((prev) => ({
      ...prev,
      [position]: !prev[position],
    }));
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "60px",
      }}
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "40px",
          maxWidth: "1200px",
        }}
      >
        {positions.map((position) => (
          <div
            key={position}
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "10px",
            }}
          >
            <div
              ref={(el) => {
                anchorRefs.current[position] = el;
              }}
              style={{ display: "inline-block" }}
            >
              <button
                onClick={() => togglePopper(position)}
                style={{
                  padding: "12px 24px",
                  cursor: "pointer",
                  border: "1px solid #e0e0e0",
                  backgroundColor: "#f5f5f5",
                  fontSize: "14px",
                  fontFamily: "inherit",
                  width: "160px",
                  textAlign: "center",
                }}
              >
                {position}
              </button>
            </div>
            <Popper
              anchorEl={anchorRefs.current[position]}
              open={!!openPositions[position]}
              position={position}
              id={`popper-${position}`}
              handleClose={() => togglePopper(position)}
              containerClassName="bg-white shadow-lg border border-gray-200"
            >
              <div className="p-4" style={{ minWidth: "200px" }}>
                <h4 className="h4 mb-2">Popper Content</h4>
                <p className="body2 mb-2" style={{ color: "#666" }}>
                  Position: <strong>{position}</strong>
                </p>
                <p className="body2 mb-3" style={{ color: "#666" }}>
                  This popper is positioned relative to the anchor element.
                </p>
                <Button
                  onClick={() => togglePopper(position)}
                  variant="tertiary"
                  size="sm"
                >
                  Close
                </Button>
              </div>
            </Popper>
          </div>
        ))}
      </div>
    </div>
  );
};

export const AllPositions: Story = {
  render: () => <AllPositionsWrapper />,
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        story:
          "Demonstrates all 12 available positions. Click any button to see how the popper is positioned relative to its anchor element.",
      },
    },
  },
};

const FlipComparisonWrapper = () => {
  const [openWithFlip, setOpenWithFlip] = useState(false);
  const [openWithoutFlip, setOpenWithoutFlip] = useState(false);
  const anchorWithFlipRef = useRef<HTMLDivElement>(null);
  const anchorWithoutFlipRef = useRef<HTMLDivElement>(null);

  return (
    <div
      style={{
        height: "150vh",
        width: "100%",
        position: "relative",
        padding: "20px",
      }}
    >
      <div
        style={{
          display: "flex",
          gap: "40px",
          justifyContent: "center",
          alignItems: "flex-start",
          paddingTop: "20px",
        }}
      >
        {/* With Flip */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "10px",
          }}
        >
          <div ref={anchorWithFlipRef} style={{ display: "inline-block" }}>
            <Button
              onClick={() => setOpenWithFlip(!openWithFlip)}
              variant="primary"
              size="md"
            >
              With Flip (Top Position)
            </Button>
          </div>
          <p className="body2 text-center" style={{ maxWidth: "200px" }}>
            ✅ Will flip to bottom if it overflows the top edge
          </p>
          <Popper
            anchorEl={anchorWithFlipRef.current}
            open={openWithFlip}
            position="top"
            id="popper-with-flip"
            handleClose={() => setOpenWithFlip(false)}
            isFlip={true}
            containerClassName="bg-white shadow-lg border border-gray-200"
          >
            <div className="p-4" style={{ width: "250px" }}>
              <h4 className="h4 mb-2">With isFlip={"{true}"}</h4>
              <p className="body2 mb-3">
                This popper automatically adjusts its position to stay visible
                within the viewport.
              </p>
              <Button
                onClick={() => setOpenWithFlip(false)}
                variant="tertiary"
                size="sm"
              >
                Close
              </Button>
            </div>
          </Popper>
        </div>

        {/* Without Flip */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "10px",
          }}
        >
          <div ref={anchorWithoutFlipRef} style={{ display: "inline-block" }}>
            <Button
              onClick={() => setOpenWithoutFlip(!openWithoutFlip)}
              variant="secondary"
              size="md"
            >
              Without Flip (Top Position)
            </Button>
          </div>
          <p className="body2 text-center" style={{ maxWidth: "200px" }}>
            ❌ Will render at top position even if it overflows
          </p>
          <Popper
            anchorEl={anchorWithoutFlipRef.current}
            open={openWithoutFlip}
            position="top"
            id="popper-without-flip"
            handleClose={() => setOpenWithoutFlip(false)}
            isFlip={false}
            containerClassName="bg-white shadow-lg border border-gray-200"
          >
            <div className="p-4" style={{ width: "250px" }}>
              <h4 className="h4 mb-2">With isFlip={"{false}"}</h4>
              <p className="body2 mb-3">
                This popper maintains its specified position regardless of
                viewport boundaries. It may be cut off at the top.
              </p>
              <Button
                onClick={() => setOpenWithoutFlip(false)}
                variant="tertiary"
                size="sm"
              >
                Close
              </Button>
            </div>
          </Popper>
        </div>
      </div>
    </div>
  );
};

export const FlipComparison: Story = {
  render: () => <FlipComparisonWrapper />,
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        story:
          "Side-by-side comparison of isFlip behavior. The left popper (isFlip=true) will automatically reposition to stay within the viewport, while the right one (isFlip=false) maintains its position even if it overflows.",
      },
    },
  },
};

const WithArrowWrapper = () => {
  const [anchorEl, setAnchorEl] = useState<HTMLDivElement | null>(null);

  return (
    <div className="p-16">
      <div ref={setAnchorEl} className="body3 inline-block">
        Anchor
      </div>
      <Popper
        anchorEl={anchorEl}
        open
        id="popper-with-arrow"
        position="right"
        positionStrategy="fixed"
        ariaRole="tooltip"
        isFlip
        disableAutoFocus
        hasArrow
        wrapperClassName="body3 border-secondary-accent rounded-lg border bg-white px-3 py-2"
      >
        Points at the anchor
      </Popper>
    </div>
  );
};

export const WithArrow: Story = {
  render: () => <WithArrowWrapper />,
  parameters: {
    docs: {
      description: {
        story:
          "The arrow follows the anchor when the popper flips or is moved to stay inside the viewport.",
      },
    },
  },
};
