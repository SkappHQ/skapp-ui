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

type PopperSide = "bottom" | "left" | "right" | "top";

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
  /** Show an arrow pointing at the anchor element. Put the border and background in `wrapperClassName`, because the arrow sits on the wrapper's edge (default: false) */
  hasArrow?: boolean;
}

interface CalculatedPosition {
  top?: number;
  left?: number;
  transform?: string;
  side?: PopperSide;
  arrowShift?: number;
}

interface ArrowStyles {
  arrow: string;
  border: string;
  background: string;
}

const ARROW_EDGE_GAP_PX = 12;

const ARROW_STYLES: Record<PopperSide, ArrowStyles> = {
  top: {
    arrow: "top-full left-1/2 -translate-x-1/2",
    border:
      "border-l-transparent border-r-transparent border-b-transparent border-t-gray-400",
    background:
      "border-l-transparent border-r-transparent border-b-transparent border-t-white top-0 left-1/2 -translate-x-1/2",
  },
  bottom: {
    arrow: "bottom-full left-1/2 -translate-x-1/2",
    border:
      "border-l-transparent border-r-transparent border-t-transparent border-b-gray-400",
    background:
      "border-l-transparent border-r-transparent border-t-transparent border-b-white bottom-0 left-1/2 -translate-x-1/2",
  },
  left: {
    arrow: "left-full top-1/2 -translate-y-1/2",
    border:
      "border-t-transparent border-b-transparent border-r-transparent border-l-gray-400",
    background:
      "border-t-transparent border-b-transparent border-r-transparent border-l-white left-0 top-1/2 -translate-y-1/2",
  },
  right: {
    arrow: "right-full top-1/2 -translate-y-1/2",
    border:
      "border-t-transparent border-b-transparent border-l-transparent border-r-gray-400",
    background:
      "border-t-transparent border-b-transparent border-l-transparent border-r-white right-0 top-1/2 -translate-y-1/2",
  },
};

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
  hasArrow = false,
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

    const [placement, alignment] = position.split("-") as [PopperSide, string?];
    const isSidePlacement = placement === "left" || placement === "right";
    const isFixedCentered = isFixed && !alignment;
    pos.side = placement;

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

    if (
      isFixedCentered &&
      typeof pos.left === "number" &&
      typeof pos.top === "number"
    ) {
      delete pos.transform;
      if (isSidePlacement) {
        pos.top -= popperRect.height / 2;
      } else {
        pos.left -= popperRect.width / 2;
      }
    }

    const boundaryWidth = isFixed
      ? window.innerWidth
      : document.documentElement.scrollWidth;
    const boundaryOffsetX = isFixed ? scrollX : 0;

    if (isFixedCentered && isSidePlacement && typeof pos.top === "number") {
      const spaceLeft = anchorRect.left;
      const spaceRight = window.innerWidth - anchorRect.right;
      const requiredSpace = popperRect.width + offset;

      const chosenSpace = placement === "left" ? spaceLeft : spaceRight;

      if (isFlip && chosenSpace < requiredSpace) {
        pos.side = spaceLeft > spaceRight ? "left" : "right";
      }

      pos.left =
        pos.side === "left"
          ? anchorRect.left - requiredSpace + scrollX
          : anchorRect.right + offset + scrollX;
      pos.top = Math.max(
        Math.min(
          pos.top,
          window.innerHeight - popperRect.height - viewportPadding + scrollY,
        ),
        viewportPadding + scrollY,
      );
    } else if (isFlip && popperRect.height > 0 && pos.top !== undefined) {
      const boundaryHeight = isFixed
        ? window.innerHeight
        : document.documentElement.scrollHeight;
      const boundaryTop = isFixed ? pos.top - scrollY : pos.top;

      if (boundaryTop < 0) {
        pos.top = anchorRect.bottom + offset + scrollY;
        if (!isSidePlacement) pos.side = "bottom";
      } else if (boundaryTop + popperRect.height > boundaryHeight) {
        pos.top = anchorRect.top - popperRect.height - offset + scrollY;
        if (!isSidePlacement) pos.side = "top";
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

    if (
      hasArrow &&
      typeof pos.left === "number" &&
      typeof pos.top === "number"
    ) {
      const popperSize = isSidePlacement ? popperRect.height : popperRect.width;
      const popperStart = isSidePlacement
        ? pos.top - scrollY
        : pos.left - scrollX;
      const popperCenter = pos.transform
        ? popperStart
        : popperStart + popperSize / 2;
      const anchorCenter = isSidePlacement
        ? anchorRect.top + anchorRect.height / 2
        : anchorRect.left + anchorRect.width / 2;
      const maxShift = Math.max(popperSize / 2 - ARROW_EDGE_GAP_PX, 0);

      pos.arrowShift = Math.max(
        Math.min(anchorCenter - popperCenter, maxShift),
        -maxShift,
      );
    }

    return pos;
  }, [
    anchorEl,
    position,
    isFlip,
    offset,
    viewportPadding,
    positionStrategy,
    hasArrow,
  ]);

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

  const { side, arrowShift } = popperPosition;
  const arrowShiftStyle =
    side === "left" || side === "right"
      ? { marginTop: arrowShift }
      : { marginLeft: arrowShift };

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
      {hasArrow && side && (
        <div
          className={`absolute ${ARROW_STYLES[side].arrow}`}
          style={arrowShiftStyle}
          aria-hidden="true"
        >
          <div className={`h-0 w-0 border-4 ${ARROW_STYLES[side].border}`} />
          <div
            className={`absolute h-0 w-0 border-[3px] ${ARROW_STYLES[side].background}`}
          />
        </div>
      )}
    </div>
  );
};

export default Popper;
