import React, {
  useState,
  useRef,
  useEffect,
  useId,
  useMemo,
  useCallback,
} from "react";
import { Popper } from "../../molecules/Popper";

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

/**
 * A customizable tooltip component that displays content on hover or focus.
 * Supports multiple positioning options (top, bottom, left, right) and includes
 * proper accessibility features with ARIA attributes. The tooltip includes
 * visual arrows pointing to the trigger element and can be customized with
 * delay timing, custom styling, and can be disabled when needed. A scrolling
 * parent does not cut it off, and it moves to the opposite side when there is no
 * room.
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
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const triggerRef = useRef<HTMLDivElement>(null);
  const generatedId = useId();
  const tooltipId = id || `tooltip-${generatedId}`;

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
        <Popper
          anchorEl={triggerRef.current}
          open
          id={tooltipId}
          position={position}
          positionStrategy="fixed"
          ariaRole="tooltip"
          viewportPadding={8}
          isFlip
          disableAutoFocus
          hasArrow
          wrapperClassName={`rounded-lg border border-gray-400 bg-white px-3 py-2 text-xs font-normal whitespace-normal text-gray-700 shadow-lg ${className}`}
        >
          <div style={tooltipStyles}>{content}</div>
        </Popper>
      )}
    </div>
  );
};

export default Tooltip;
