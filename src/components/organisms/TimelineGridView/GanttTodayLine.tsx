import React from "react";

export interface GanttTodayLineProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "className"> {
  left: number;
  height?: number;
  top?: number;
  label?: React.ReactNode;
  isMarkerVisible?: boolean;
  isLineVisible?: boolean;
  color?: string;
  className?: string;
}

export const GANTT_TODAY_LABEL_HEIGHT = 20;

const MARKER_MARGIN_CLASSES = {
  withLabel: "-mt-1",
  withoutLabel: "mt-0.5",
};

/**
 * Vertical "today" indicator for a timeline/Gantt chart: a 2px line with an
 * optional date pill and diamond pointer on top. It ignores pointer events so
 * bars underneath stay interactive; positioning is owned by the caller.
 * Sits at z-9, above GanttPlaceholder (z-4).
 *
 * @param left - X position of the line, in px
 * @param height - Height of the line, in px. Omit to stretch from `top` to the bottom of the container
 * @param top - Y position of the top of the line, in px
 * @param label - Content of the date pill shown on top, one line of text. Omit to hide the pill
 * @param isMarkerVisible - Shows the diamond pointer on top of the line
 * @param isLineVisible - Shows the vertical line. Hide it to show only the pill and pointer
 * @param color - CSS color of the line, pill and marker
 * @param className - Additional CSS classes for the container
 * @returns TSX.Element - Rendered today line
 */
const GanttTodayLine: React.FC<GanttTodayLineProps> = ({
  left,
  height,
  top = 0,
  label,
  isMarkerVisible = true,
  isLineVisible = true,
  color = "var(--color-primary-accent)",
  className = "",
  style,
  ...rest
}) => {
  const hasLabel = label != null;
  const colorStyle = { background: color };

  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute z-[9] w-0 ${className}`}
      style={{
        left,
        top,
        ...(height === undefined ? { bottom: 0 } : { height }),
        ...style,
      }}
      {...rest}
    >
      {isLineVisible && (
        <div
          className="absolute top-0 -left-px h-full w-0.5"
          style={colorStyle}
        />
      )}
      {(hasLabel || isMarkerVisible) && (
        <div className="absolute top-0 left-0 flex -translate-x-1/2 flex-col items-center">
          {hasLabel && (
            <span
              className="relative z-[1] flex items-center rounded-full px-2 text-center text-xs leading-4 font-semibold text-white"
              style={{ ...colorStyle, minHeight: GANTT_TODAY_LABEL_HEIGHT }}
            >
              {label}
            </span>
          )}
          {isMarkerVisible && (
            <span
              className={`size-2 rotate-45 ${MARKER_MARGIN_CLASSES[hasLabel ? "withLabel" : "withoutLabel"]}`}
              style={colorStyle}
            />
          )}
        </div>
      )}
    </div>
  );
};

export default GanttTodayLine;
