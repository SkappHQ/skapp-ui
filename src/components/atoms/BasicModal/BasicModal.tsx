import React, { useEffect, useRef, useCallback } from "react";

interface ZIndex {
  backdrop?: number;
  modal?: number;
}

/** Overlay stacking for the Skapp modals: above the core drawer (z-index 1300). */
const DEFAULT_OVERLAY_Z_INDEX: Required<ZIndex> = {
  backdrop: 1350,
  modal: 1400,
};

type DialogRole = "dialog" | "alertdialog";

/**
 * Props for BasicModal. `id` prefixes the ids used for labelling: the element with id `${id}-title` names the dialog and, when it has a `tabindex` attribute (for example `tabIndex={-1}`), receives focus when the modal opens; otherwise the modal container does. The element with id `${id}-content` describes the dialog when `hasDescription` is set.
 */
interface BasicModalProps {
  isOpen: boolean;
  showBackDrop?: boolean;
  hasDescription?: boolean;
  id: string;
  children: React.ReactNode;
  className?: string;
  onClose: () => void;
  closeOnBackdropClick?: boolean;
  backdropBlur?: boolean;
  zIndex?: ZIndex;
  width?: number;
  height?: number;
  ariaLabel?: string;
  role?: DialogRole;
}

const BasicModal: React.FC<BasicModalProps> = ({
  id,
  isOpen,
  showBackDrop = true,
  hasDescription = false,
  children,
  className,
  onClose,
  closeOnBackdropClick = false,
  backdropBlur = false,
  zIndex = {
    backdrop: 99,
    modal: 100,
  },
  width,
  height,
  ariaLabel,
  role = "dialog",
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const previouslyFocusedElementRef = useRef<HTMLElement | null>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);

  // Callback ref to handle focus on the "Modal Container" specifically
  const modalContainerCallbackRef = useCallback(
    (node: HTMLDivElement | null) => {
      if (node && isOpen) {
        requestAnimationFrame(() => {
          const title = node.ownerDocument.getElementById(`${id}-title`);
          const focusTarget =
            title && node.contains(title) && title.hasAttribute("tabindex")
              ? title
              : node;
          focusTarget.focus();

          // Ensure we didn't accidentally focus a child instead
          const focusedChild = document.activeElement;
          if (
            focusedChild &&
            focusedChild !== node &&
            !node.contains(focusedChild)
          ) {
            node.focus();
          }
        });
      }
      containerRef.current = node;
    },
    [isOpen, id],
  );

  // Store the previously focused element
  useEffect(() => {
    if (isOpen) {
      previouslyFocusedElementRef.current =
        document.activeElement as HTMLElement;
    }
  }, [isOpen]);

  // Keyboard and Focus Trap logic
  useEffect(() => {
    if (!isOpen) return;

    const container = containerRef.current;
    if (!container) return;

    const title = container.ownerDocument.getElementById(`${id}-title`);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }

      if (event.key === "Tab" && !event.defaultPrevented) {
        const focusableElements = container.querySelectorAll(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
        );
        const focusableArray = Array.from(focusableElements) as HTMLElement[];

        if (focusableArray.length === 0) {
          event.preventDefault();
          container.focus();
          return;
        }

        const firstElement = focusableArray[0];
        const lastElement = focusableArray[focusableArray.length - 1];
        const currentElement = document.activeElement;

        // If focus is on the container, the title or outside the modal, move to the first or last element
        if (
          currentElement === container ||
          currentElement === title ||
          !container.contains(currentElement)
        ) {
          event.preventDefault();
          if (event.shiftKey) {
            lastElement.focus();
          } else {
            firstElement.focus();
          }
          return;
        }

        // Circular tabbing
        if (event.shiftKey && currentElement === firstElement) {
          event.preventDefault();
          lastElement.focus();
        } else if (!event.shiftKey && currentElement === lastElement) {
          event.preventDefault();
          firstElement.focus();
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose, id]);

  // Restore focus on close
  useEffect(() => {
    if (!isOpen && previouslyFocusedElementRef.current) {
      const elementToFocus = previouslyFocusedElementRef.current;
      requestAnimationFrame(() => {
        elementToFocus?.focus?.();
      });
      previouslyFocusedElementRef.current = null;
    }
  }, [isOpen]);

  // Lock background scroll while modal is open
  useEffect(() => {
    if (!isOpen) return;

    const { body, documentElement } = document;
    const scrollbarWidth = window.innerWidth - documentElement.clientWidth;
    const scrollY = window.scrollY;

    const previousStyles = {
      overflow: body.style.overflow,
      position: body.style.position,
      top: body.style.top,
      paddingRight: body.style.paddingRight,
    };

    body.style.overflow = "hidden";
    body.style.position = "fixed";
    body.style.top = `-${scrollY}px`;

    if (scrollbarWidth > 0) {
      body.style.paddingRight = `${scrollbarWidth}px`;
    }

    return () => {
      body.style.overflow = previousStyles.overflow;
      body.style.position = previousStyles.position;
      body.style.top = previousStyles.top;
      body.style.paddingRight = previousStyles.paddingRight;
      window.scrollTo(0, scrollY);
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const frozenSiblings: HTMLElement[] = [];
    let current: HTMLElement | null = wrapperRef.current;

    while (current && current !== document.body) {
      const parent: HTMLElement | null = current.parentElement;
      if (!parent) break;

      Array.from(parent.children).forEach((sibling) => {
        const siblingElement = sibling as HTMLElement;

        if (siblingElement === current || siblingElement.inert) {
          return;
        }

        siblingElement.inert = true;
        frozenSiblings.push(siblingElement);
      });

      current = parent;
    }

    return () => {
      frozenSiblings.forEach((element) => {
        element.inert = false;
      });
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div ref={wrapperRef}>
      {/* Backdrop */}
      {showBackDrop && (
        <div
          onClick={(e) => {
            if (e.target === e.currentTarget && closeOnBackdropClick) {
              onClose();
            }
          }}
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100vw",
            height: "100vh",
            background: backdropBlur ? "rgba(0,0,0,0.2)" : "rgba(0,0,0,0.5)",
            backdropFilter: backdropBlur ? "blur(8px)" : "none",
            WebkitBackdropFilter: backdropBlur ? "blur(8px)" : "none",
            zIndex: zIndex.backdrop,
            cursor: closeOnBackdropClick ? "pointer" : "default",
          }}
          aria-hidden="true"
        />
      )}

      {/* Screen Overlay (Centered Layout) */}
      <div
        className="fixed inset-0 flex h-screen w-screen items-center justify-center"
        style={{ zIndex: zIndex.modal }}
        onClick={(e) => {
          if (e.target === e.currentTarget && closeOnBackdropClick) {
            onClose();
          }
        }}
      >
        {/* MODAL CONTAINER: This now receives the focus */}
        <div
          ref={modalContainerCallbackRef}
          tabIndex={-1} // Programmatic focusable, but skips natural tab order
          className="relative w-auto outline-none"
        >
          <div
            role={role}
            aria-modal="true"
            id={`${id}-wrapper`}
            aria-label={ariaLabel}
            aria-labelledby={ariaLabel ? undefined : `${id}-title`}
            aria-describedby={hasDescription ? `${id}-content` : undefined}
            style={{
              width,
              height,
            }}
            className={`rounded-2xl bg-white drop-shadow-lg ${className ?? ""}`}
          >
            {children}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BasicModal;
export { DEFAULT_OVERLAY_Z_INDEX };
export type { BasicModalProps, ZIndex, DialogRole };
