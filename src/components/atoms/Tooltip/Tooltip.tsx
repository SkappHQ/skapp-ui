import React, {
  useState,
  useRef,
  useEffect,
  useId,
  useMemo,
  useCallback,
} from "react";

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
  tooltip: string;
  arrow: string;
  arrowBorder: string;
  arrowBackground: string;
}

const POSITION_CONFIGS: Record<TooltipPosition, PositionConfig> = {
  top: {
    tooltip: "bottom-full left-1/2 -translate-x-1/2 mb-2",
    arrow: "top-full left-1/2 -translate-x-1/2",
    arrowBorder:
      "border-l-transparent border-r-transparent border-b-transparent border-t-gray-400",
    arrowBackground:
      "border-l-transparent border-r-transparent border-b-transparent border-t-white top-0 left-1/2 -translate-x-1/2",
  },
  bottom: {
    tooltip: "top-full left-1/2 -translate-x-1/2 mt-2",
    arrow: "bottom-full left-1/2 -translate-x-1/2",
    arrowBorder:
      "border-l-transparent border-r-transparent border-t-transparent border-b-gray-400",
    arrowBackground:
      "border-l-transparent border-r-transparent border-t-transparent border-b-white bottom-0 left-1/2 -translate-x-1/2",
  },
  left: {
    tooltip: "right-full top-1/2 -translate-y-1/2 mr-2",
    arrow: "left-full top-1/2 -translate-y-1/2",
    arrowBorder:
      "border-t-transparent border-b-transparent border-r-transparent border-l-gray-400",
    arrowBackground:
      "border-t-transparent border-b-transparent border-r-transparent border-l-white left-0 top-1/2 -translate-y-1/2",
  },
  right: {
    tooltip: "left-full top-1/2 -translate-y-1/2 ml-2",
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
 * delay timing, custom styling, and can be disabled when needed.
 *
 * @param content - Content to display in the tooltip; accepts a string or any React node
 * @param position - Position of the tooltip relative to the trigger (default: "top")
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
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const tooltipRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLDivElement>(null);
  const boxRef = useRef<HTMLDivElement>(null);
  const generatedId = useId();
  const tooltipId = id || `tooltip-${generatedId}`;

  // Memoize position configuration to avoid recalculation
  const positionConfig = useMemo(() => POSITION_CONFIGS[position], [position]);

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

  const placeOverTrigger = useCallback((box: HTMLDivElement | null) => {
    boxRef.current = box;
    if (!box || !triggerRef.current) return;
    box.style.left = "";
    box.style.top = "";
    const origin = box.getBoundingClientRect();
    const trigger = triggerRef.current.getBoundingClientRect();
    box.style.left = `${trigger.left - origin.left}px`;
    box.style.top = `${trigger.top - origin.top}px`;
    box.style.width = `${trigger.width}px`;
    box.style.height = `${trigger.height}px`;
  }, []);

  const handleReposition = useCallback((): void => {
    placeOverTrigger(boxRef.current);
  }, [placeOverTrigger]);

  const handleTriggerVisibility = useCallback(
    (entries: IntersectionObserverEntry[]): void => {
      if (!boxRef.current) return;
      const latestEntry = entries[entries.length - 1];
      boxRef.current.style.visibility = latestEntry.isIntersecting
        ? "visible"
        : "hidden";
    },
    [],
  );

  useEffect(() => {
    if (!isVisible || !triggerRef.current) return;

    window.addEventListener("scroll", handleReposition, true);
    window.addEventListener("resize", handleReposition);
    const visibilityObserver = new IntersectionObserver(
      handleTriggerVisibility,
    );
    visibilityObserver.observe(triggerRef.current);

    return () => {
      window.removeEventListener("scroll", handleReposition, true);
      window.removeEventListener("resize", handleReposition);
      visibilityObserver.disconnect();
    };
  }, [isVisible, handleReposition, handleTriggerVisibility]);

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

      {isVisible && (
        <div
          ref={placeOverTrigger}
          className="pointer-events-none fixed top-0 left-0 z-50"
        >
          <div
            ref={tooltipRef}
            id={tooltipId}
            role="tooltip"
            className={`absolute rounded-lg border border-gray-400 bg-white px-3 py-2 text-xs font-normal whitespace-normal text-gray-700 shadow-lg ${positionConfig.tooltip} ${className}`}
            style={tooltipStyles}
          >
            {content}
            <div
              className={`absolute ${positionConfig.arrow}`}
              aria-hidden="true"
            >
              <div
                className={`h-0 w-0 border-4 ${positionConfig.arrowBorder}`}
              />
              <div
                className={`absolute h-0 w-0 border-[3px] ${positionConfig.arrowBackground}`}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Tooltip;
