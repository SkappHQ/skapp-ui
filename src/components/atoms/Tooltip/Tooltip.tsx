import React, {
  useState,
  useRef,
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useCallback,
} from "react";
import { createPortal } from "react-dom";
import { getTooltipLayout, type TooltipLayout } from "./utils";

export type TooltipPosition = "top" | "bottom" | "left" | "right";

export interface TooltipProps {
  content: React.ReactNode;
  position?: TooltipPosition;
  children: React.ReactNode;
  className?: string;
  delay?: number;
  disabled?: boolean;
  id?: string;
  fullWidth?: boolean;
}

interface PositionConfig {
  arrow: string;
  arrowBorder: string;
  arrowBackground: string;
}

const POSITION_CONFIGS: Record<TooltipPosition, PositionConfig> = {
  top: {
    arrow: "top-full left-1/2 -translate-x-1/2",
    arrowBorder:
      "border-l-transparent border-r-transparent border-b-transparent border-t-gray-400",
    arrowBackground:
      "border-l-transparent border-r-transparent border-b-transparent border-t-white top-0 left-1/2 -translate-x-1/2",
  },
  bottom: {
    arrow: "bottom-full left-1/2 -translate-x-1/2",
    arrowBorder:
      "border-l-transparent border-r-transparent border-t-transparent border-b-gray-400",
    arrowBackground:
      "border-l-transparent border-r-transparent border-t-transparent border-b-white bottom-0 left-1/2 -translate-x-1/2",
  },
  left: {
    arrow: "left-full top-1/2 -translate-y-1/2",
    arrowBorder:
      "border-t-transparent border-b-transparent border-r-transparent border-l-gray-400",
    arrowBackground:
      "border-t-transparent border-b-transparent border-r-transparent border-l-white left-0 top-1/2 -translate-y-1/2",
  },
  right: {
    arrow: "right-full top-1/2 -translate-y-1/2",
    arrowBorder:
      "border-t-transparent border-b-transparent border-l-transparent border-r-gray-400",
    arrowBackground:
      "border-t-transparent border-b-transparent border-l-transparent border-r-white right-0 top-1/2 -translate-y-1/2",
  },
};

/**
 * A customizable tooltip component that displays content on hover or focus.
 * Supports multiple positioning options (top, bottom, left, right) and includes
 * proper accessibility features with ARIA attributes. The tooltip includes
 * visual arrows pointing to the trigger element and can be customized with
 * delay timing, custom styling, and can be disabled when needed. It is drawn on
 * the document body, above modals, so a scrolling or clipping parent does not cut
 * it off, and it moves to the opposite side when there is no room.
 *
 * @param content - Content to display in the tooltip; accepts a string or any React node
 * @param position - Preferred position of the tooltip relative to the trigger (default: "top")
 * @param children - Trigger element that activates the tooltip
 * @param className - Additional CSS classes for styling
 * @param delay - Delay before showing tooltip in milliseconds (default: 200)
 * @param disabled - Whether the tooltip is disabled (default: false)
 * @param id - Custom ID for the tooltip element
 * @param fullWidth - Whether the trigger wrapper spans the full width (default: false). Meant for `top` and `bottom`, where the tooltip centres on the whole row; with `left` or `right` it sits outside the row's outer edge. The trigger must be focusable for keyboard users
 * @returns TSX.Element - Rendered tooltip component
 */
const Tooltip: React.FC<TooltipProps> = ({
  content,
  position = "top",
  children,
  className = "",
  delay = 200,
  disabled = false,
  id,
  fullWidth = false,
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const [layout, setLayout] = useState<TooltipLayout>({
    position,
    top: 0,
    left: 0,
    arrowShift: 0,
  });
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const tooltipRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLDivElement>(null);
  const generatedId = useId();
  const tooltipId = id || `tooltip-${generatedId}`;

  const positionConfig = POSITION_CONFIGS[layout.position];
  const isVertical = layout.position === "top" || layout.position === "bottom";

  const showTooltip = useCallback(() => {
    if (disabled) return;
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    timeoutRef.current = setTimeout(() => {
      setIsVisible(true);
    }, delay);
  }, [disabled, delay]);

  const hideTooltip = useCallback(() => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    setIsVisible(false);
  }, []);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  useLayoutEffect(() => {
    if (!isVisible) return;

    const updateLayout = () => {
      if (!triggerRef.current || !tooltipRef.current) return;
      setLayout(
        getTooltipLayout(
          triggerRef.current.getBoundingClientRect(),
          tooltipRef.current.getBoundingClientRect(),
          position,
        ),
      );
    };

    updateLayout();
    window.addEventListener("scroll", updateLayout, true);
    window.addEventListener("resize", updateLayout);

    return () => {
      window.removeEventListener("scroll", updateLayout, true);
      window.removeEventListener("resize", updateLayout);
    };
  }, [isVisible, position, content]);

  // Memoize tooltip styles
  const tooltipStyles = useMemo(
    () => ({
      maxWidth: "323px",
      minWidth: "max-content",
      width: "max-content",
      overflowWrap: "break-word" as const,
      wordBreak: "break-word" as const,
    }),
    [],
  );

  const wrapperClass = fullWidth ? "block w-full" : "inline-block";

  return (
    <div className={`relative ${wrapperClass}`}>
      <div
        ref={triggerRef}
        onMouseEnter={showTooltip}
        onMouseLeave={hideTooltip}
        onFocus={showTooltip}
        onBlur={hideTooltip}
        aria-describedby={isVisible ? tooltipId : undefined}
        className={wrapperClass}
      >
        {children}
      </div>

      {isVisible &&
        createPortal(
          <div
            ref={tooltipRef}
            id={tooltipId}
            role="tooltip"
            className={`body3 fixed z-1500 rounded-lg border border-gray-400 bg-white px-3 py-2 whitespace-normal text-gray-700 shadow-lg ${className}`}
            style={{ ...tooltipStyles, top: layout.top, left: layout.left }}
          >
            {content}
            <div
              className={`absolute ${positionConfig.arrow}`}
              style={
                isVertical
                  ? { marginLeft: layout.arrowShift }
                  : { marginTop: layout.arrowShift }
              }
              aria-hidden="true"
            >
              <div
                className={`h-0 w-0 border-4 ${positionConfig.arrowBorder}`}
              />
              <div
                className={`absolute h-0 w-0 border-[3px] ${positionConfig.arrowBackground}`}
              />
            </div>
          </div>,
          document.body,
        )}
    </div>
  );
};

export default Tooltip;
