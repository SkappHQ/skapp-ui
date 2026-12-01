import React, {
  JSX,
  KeyboardEvent,
  ReactNode,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

export type PopperPosition =
  | "bottom-end"
  | "bottom-start"
  | "bottom"
  | "left-end"
  | "left-start"
  | "left"
  | "right-end"
  | "right-start"
  | "right"
  | "top-end"
  | "top-start"
  | "top";

type PositionStrategy = "absolute" | "fixed" | "relative" | "sticky";

export interface PopperProps {
  /** The HTML element to which the popper is anchored. When null, popper will not render. */
  anchorEl: null | HTMLElement;
  /** Optional fixed width for the popper to match the anchor element width */
  anchorElWidth?: number;
  /** Callback function triggered when the popper should close (click away, Escape key) */
  handleClose?: (e: MouseEvent | TouchEvent | KeyboardEvent) => void;
  /** Position of the popper relative to the anchor element */
  position: PopperPosition;
  /** Unique identifier for the popper element */
  id: string | undefined;
  /** Controls the visibility of the popper */
  open: boolean;
  /** Content to be displayed inside the popper */
  children?: ReactNode;
  /** Additional CSS classes for the wrapper div */
  wrapperClassName?: string;
  /** Additional CSS classes for the container div */
  containerClassName?: string;
  /** Enable automatic flipping to avoid viewport overflow (default: false) */
  isFlip?: boolean;
  /** Transition duration in milliseconds (default: 100) */
  timeout?: number;
  /** ARIA label for accessibility */
  ariaLabel?: string;
  /** ARIA role for the popper element (default: "dialog") */
  ariaRole?: string;
  /** ID of the element that labels this popper for accessibility */
  ariaLabelledBy?: string;
  /** Distance in pixels between the popper and the anchor element (default: 8) */
  offset?: number;
  /** Padding in pixels between the popper and the page edges (default: 16) */
  viewportPadding?: number;
  /** Positioning strategy for the popper element (default: "absolute") */
  positionStrategy?: PositionStrategy;
  /** Disable automatic focus of the first focusable element inside the popper when it opens */
  disableAutoFocus?: boolean;
  /** Called once the popper is open and positioned, i.e. when its content becomes focusable */
  onOpened?: () => void;
}

interface CalculatedPosition {
  top?: number;
  left?: number;
  transform?: string;
}

const Popper = ({
  anchorEl,
  anchorElWidth,
  handleClose,
  position,
  id,
  open,
  children,
  wrapperClassName = "",
  containerClassName = "",
  isFlip = false,
  timeout = 100,
  ariaLabel,
  ariaRole = "dialog",
  ariaLabelledBy,
  offset = 8,
  viewportPadding = 16,
  positionStrategy = "absolute",
  disableAutoFocus = false,
  onOpened,
}: PopperProps): JSX.Element | null => {
  const popperRef = useRef<HTMLDivElement>(null);
  const previousActiveElement = useRef<Element | null>(null);
  const wasOpen = useRef(false);
  const [popperPosition, setPopperPosition] = useState<CalculatedPosition>({});
  const [isPositioned, setIsPositioned] = useState(false);

  const calculatePosition = useCallback((): CalculatedPosition => {
    if (!anchorEl || !popperRef.current) return {};

    const anchorRect = anchorEl.getBoundingClientRect();
    const popperRect = popperRef.current.getBoundingClientRect();

    const isFixed = positionStrategy === "fixed";
    const parentRect =
      popperRef.current.offsetParent?.getBoundingClientRect() ||
      (isFixed
        ? { top: 0, left: 0 }
        : { top: -window.scrollY, left: -window.scrollX });
    const scrollY = -parentRect.top;
    const scrollX = -parentRect.left;
    const pos: CalculatedPosition = {};

    const [placement, alignment] = position.split("-") as [string, string?];

    switch (placement) {
      case "bottom":
        pos.top = anchorRect.bottom + offset + scrollY;
        if (alignment === "start") {
          pos.left = anchorRect.left + scrollX;
        } else if (alignment === "end") {
          pos.left = anchorRect.right - popperRect.width + scrollX;
        } else {
          pos.left = anchorRect.left + anchorRect.width / 2 + scrollX;
          pos.transform = "translateX(-50%)";
        }
        break;
      case "top":
        pos.top = anchorRect.top - popperRect.height - offset + scrollY;
        if (alignment === "start") {
          pos.left = anchorRect.left + scrollX;
        } else if (alignment === "end") {
          pos.left = anchorRect.right - popperRect.width + scrollX;
        } else {
          pos.left = anchorRect.left + anchorRect.width / 2 + scrollX;
          pos.transform = "translateX(-50%)";
        }
        break;
      case "left":
        pos.left = anchorRect.left - popperRect.width - offset + scrollX;
        if (alignment === "start") {
          pos.top = anchorRect.top + scrollY;
        } else if (alignment === "end") {
          pos.top = anchorRect.bottom - popperRect.height + scrollY;
        } else {
          pos.top = anchorRect.top + anchorRect.height / 2 + scrollY;
          pos.transform = "translateY(-50%)";
        }
        break;
      case "right":
        pos.left = anchorRect.right + offset + scrollX;
        if (alignment === "start") {
          pos.top = anchorRect.top + scrollY;
        } else if (alignment === "end") {
          pos.top = anchorRect.bottom - popperRect.height + scrollY;
        } else {
          pos.top = anchorRect.top + anchorRect.height / 2 + scrollY;
          pos.transform = "translateY(-50%)";
        }
        break;
    }

    const boundaryWidth = isFixed
      ? window.innerWidth
      : document.documentElement.scrollWidth;
    const boundaryOffsetX = isFixed ? scrollX : 0;

    if (isFlip && popperRect.height > 0 && pos.top !== undefined) {
      const boundaryHeight = isFixed
        ? window.innerHeight
        : document.documentElement.scrollHeight;
      const boundaryTop = isFixed ? pos.top - scrollY : pos.top;

      if (boundaryTop < 0) {
        pos.top = anchorRect.bottom + offset + scrollY;
      } else if (boundaryTop + popperRect.height > boundaryHeight) {
        pos.top = anchorRect.top - popperRect.height - offset + scrollY;
      }
    }

    if (pos.left !== undefined) {
      if (pos.left - boundaryOffsetX < viewportPadding) {
        pos.left = viewportPadding + boundaryOffsetX;
      }
      const maxLeft =
        boundaryWidth - popperRect.width - viewportPadding + boundaryOffsetX;
      if (pos.left > maxLeft) {
        pos.left = maxLeft;
      }
    }

    return pos;
  }, [anchorEl, position, isFlip, offset, viewportPadding, positionStrategy]);

  useEffect(() => {
    if (open && anchorEl) {
      setIsPositioned(false);
      requestAnimationFrame(() => {
        setPopperPosition(calculatePosition());
        requestAnimationFrame(() => {
          setIsPositioned(true);
        });
      });
    } else {
      setIsPositioned(false);
    }
  }, [open, anchorEl, calculatePosition]);

  useEffect(() => {
    if (!open || !anchorEl) return;

    const updatePosition = () => setPopperPosition(calculatePosition());

    window.addEventListener("scroll", updatePosition, true);
    window.addEventListener("resize", updatePosition);

    let resizeObserver: ResizeObserver | null = null;
    if (typeof ResizeObserver !== "undefined") {
      resizeObserver = new ResizeObserver(() =>
        requestAnimationFrame(updatePosition),
      );
      resizeObserver.observe(anchorEl);
      if (popperRef.current) {
        resizeObserver.observe(popperRef.current);
      }
    }

    return () => {
      window.removeEventListener("scroll", updatePosition, true);
      window.removeEventListener("resize", updatePosition);
      resizeObserver?.disconnect();
    };
  }, [open, anchorEl, calculatePosition]);

  useEffect(() => {
    if (open && !wasOpen.current) {
      wasOpen.current = true;
      previousActiveElement.current = document.activeElement;
    } else if (!open && wasOpen.current) {
      wasOpen.current = false;
      (previousActiveElement.current as HTMLElement | null)?.focus();
    }
  }, [open]);

  useEffect(() => {
    if (!open || !isPositioned) return;

    if (!disableAutoFocus) {
      popperRef.current
        ?.querySelector<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
        )
        ?.focus();
    }
    onOpened?.();
  }, [open, isPositioned, disableAutoFocus, onOpened]);

  useEffect(() => {
    if (!open) return;

    const handleClickAway = (e: MouseEvent | TouchEvent) => {
      const target = e.target as Node;
      if (
        popperRef.current &&
        !popperRef.current.contains(target) &&
        anchorEl &&
        !anchorEl.contains(target)
      ) {
        handleClose?.(e);
      }
    };

    document.addEventListener("mousedown", handleClickAway);
    document.addEventListener("touchstart", handleClickAway);

    return () => {
      document.removeEventListener("mousedown", handleClickAway);
      document.removeEventListener("touchstart", handleClickAway);
    };
  }, [open, anchorEl, handleClose]);

  if (!open || !anchorEl) return null;

  const isModal = ariaRole === "dialog" || ariaRole === "alertdialog";
  const isRovingFocusRole = ariaRole === "menu" || ariaRole === "listbox";

  let popperTabIndex: number | undefined;
  if (isRovingFocusRole) {
    popperTabIndex = -1;
  } else if (isModal) {
    popperTabIndex = 0;
  }

  return (
    <div
      ref={popperRef}
      id={id}
      role={ariaRole}
      aria-label={ariaLabel}
      aria-labelledby={ariaLabelledBy}
      aria-modal={isModal || undefined}
      tabIndex={popperTabIndex}
      onKeyDown={(e) => {
        if (e.key !== "Escape" || !handleClose) return;
        e.preventDefault();
        e.nativeEvent.stopImmediatePropagation();
        handleClose(e);
      }}
      style={{
        position: positionStrategy,
        top: popperPosition.top ?? 0,
        left: popperPosition.left ?? 0,
        transform: popperPosition.transform,
        width: anchorElWidth ? `${anchorElWidth}px` : undefined,
        zIndex: 1300,
        visibility: isPositioned ? "visible" : "hidden",
        opacity: isPositioned ? 1 : 0,
        transition: `opacity ${timeout}ms ease-in-out`,
      }}
      className={`outline-none ${wrapperClassName}`}
    >
      <div
        className={`flex flex-col overflow-hidden ${containerClassName}`}
        style={{
          maxHeight:
            popperPosition.top !== undefined
              ? `${document.documentElement.scrollHeight - popperPosition.top - viewportPadding}px`
              : undefined,
        }}
      >
        {children}
      </div>
    </div>
  );
};

export default Popper;
