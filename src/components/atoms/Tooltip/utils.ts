import type { TooltipPosition } from "./Tooltip";

export interface TooltipLayout {
  position: TooltipPosition;
  top: number;
  left: number;
  arrowShift: number;
}

const TRIGGER_GAP_PX = 8;
const VIEWPORT_MARGIN_PX = 8;

const OPPOSITE_POSITION: Record<TooltipPosition, TooltipPosition> = {
  top: "bottom",
  bottom: "top",
  left: "right",
  right: "left",
};

const getAvailableSpace = (
  triggerRect: DOMRect,
  position: TooltipPosition,
): number => {
  switch (position) {
    case "top":
      return triggerRect.top;
    case "bottom":
      return window.innerHeight - triggerRect.bottom;
    case "left":
      return triggerRect.left;
    case "right":
      return window.innerWidth - triggerRect.right;
  }
};

const clampToViewport = (
  start: number,
  size: number,
  viewportSize: number,
): number =>
  Math.max(
    VIEWPORT_MARGIN_PX,
    Math.min(start, viewportSize - size - VIEWPORT_MARGIN_PX),
  );

/**
 * Works out where to draw a tooltip in viewport coordinates. It moves to the
 * opposite side when it does not fit on the preferred one and there is more
 * room there, and slides along the trigger to stay inside the viewport.
 * `arrowShift` is how far the arrow moves so it still points at the trigger.
 *
 * Example: a 100px wide tooltip under a 20px wide trigger at the left edge
 * (`left: 0`) -> `{ position: "bottom", left: 8, arrowShift: -48, … }`
 */
export const getTooltipLayout = (
  triggerRect: DOMRect,
  tooltipRect: DOMRect,
  preferredPosition: TooltipPosition,
): TooltipLayout => {
  const isVertical =
    preferredPosition === "top" || preferredPosition === "bottom";
  const tooltipSize = isVertical ? tooltipRect.height : tooltipRect.width;
  const preferredSpace = getAvailableSpace(triggerRect, preferredPosition);
  const oppositePosition = OPPOSITE_POSITION[preferredPosition];
  const shouldFlip =
    preferredSpace < tooltipSize + TRIGGER_GAP_PX &&
    getAvailableSpace(triggerRect, oppositePosition) > preferredSpace;
  const position = shouldFlip ? oppositePosition : preferredPosition;

  if (isVertical) {
    const centredLeft =
      triggerRect.left + (triggerRect.width - tooltipRect.width) / 2;
    const left = clampToViewport(
      centredLeft,
      tooltipRect.width,
      window.innerWidth,
    );
    const top =
      position === "top"
        ? triggerRect.top - tooltipRect.height - TRIGGER_GAP_PX
        : triggerRect.bottom + TRIGGER_GAP_PX;

    return { position, top, left, arrowShift: centredLeft - left };
  }

  const centredTop =
    triggerRect.top + (triggerRect.height - tooltipRect.height) / 2;
  const top = clampToViewport(
    centredTop,
    tooltipRect.height,
    window.innerHeight,
  );
  const left =
    position === "left"
      ? triggerRect.left - tooltipRect.width - TRIGGER_GAP_PX
      : triggerRect.right + TRIGGER_GAP_PX;

  return { position, top, left, arrowShift: centredTop - top };
};
