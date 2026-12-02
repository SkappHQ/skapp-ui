import React from "react";

export enum SpinnerColor {
  PRIMARY_ACCENT = "primary-accent",
  BLUE_MID = "blue-mid",
}

const SPINNER_COLOR_CLASSES: Record<SpinnerColor, string> = {
  [SpinnerColor.PRIMARY_ACCENT]: "text-primary-accent",
  [SpinnerColor.BLUE_MID]: "text-[var(--color-blue-mid)]",
};

/**
 * Props for the Spinner component
 */
interface SpinnerProps {
  /** Width and height of the spinner in pixels (default: 20) */
  size?: number;
  /** Colour of the arc (default: SpinnerColor.PRIMARY_ACCENT) */
  color?: SpinnerColor;
}

/**
 * A circular loading spinner with a grey track and an animated arc
 */
const Spinner: React.FC<SpinnerProps> = ({
  size = 20,
  color = SpinnerColor.PRIMARY_ACCENT,
}) => {
  const spinnerSize = `${size}px`;

  return (
    <span
      className={`inline-block ${SPINNER_COLOR_CLASSES[color]}`}
      style={{ width: spinnerSize, height: spinnerSize }}
      aria-hidden="true"
    >
      <svg className="block" viewBox="22 22 44 44">
        <g>
          <animateTransform
            attributeName="transform"
            type="rotate"
            from="0 44 44"
            to="360 44 44"
            dur="1.4s"
            repeatCount="indefinite"
          />
          <circle
            className="text-border-surface-secondary"
            cx="44"
            cy="44"
            r="20.2"
            fill="none"
            stroke="currentColor"
            strokeWidth="3.6"
          />
          <circle
            cx="44"
            cy="44"
            r="20.2"
            fill="none"
            stroke="currentColor"
            strokeWidth="3.6"
            strokeDasharray="80 200"
            strokeDashoffset="0"
          >
            <animate
              attributeName="stroke-dasharray"
              values="1 200;100 200;1 200"
              keyTimes="0;0.5;1"
              calcMode="spline"
              keySplines="0.42 0 0.58 1;0.42 0 0.58 1"
              dur="1.4s"
              repeatCount="indefinite"
            />
            <animate
              attributeName="stroke-dashoffset"
              values="0;-15;-126"
              keyTimes="0;0.5;1"
              calcMode="spline"
              keySplines="0.42 0 0.58 1;0.42 0 0.58 1"
              dur="1.4s"
              repeatCount="indefinite"
            />
          </circle>
        </g>
      </svg>
    </span>
  );
};

export default Spinner;
export type { SpinnerProps };
