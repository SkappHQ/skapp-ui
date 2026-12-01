import React, { ReactNode, useEffect, useState, useRef } from "react";
import { IconButton } from "../../atoms";
import { CloseIcon } from "../../../icons";

interface SidePanelProps {
  isOpen: boolean;
  onClose: () => void;
  header?: ReactNode;
  headerActions?: ReactNode;
  children?: ReactNode;
  footer?: ReactNode;
  width?: "sm" | "md" | "lg" | "xl" | "full";
  closeOnBackdropClick?: boolean;
  animation?: "slide" | "fade" | "scale";
  // Accessibility props
  ariaLabelledBy?: string;
  ariaDescribedBy?: string;
  closeAriaLabel?: string;
}

/**
 * A fully reusable SidePanel component with customizable animations.
 * It includes a header with optional actions and a close control.
 * @param {boolean} isOpen - Controls the visibility of the SidePanel.
 * @param {() => void} onClose - Function to call when the SidePanel should be closed.
 * @param {ReactNode} header - Optional header content to be displayed in the SidePanel header.
 * @param {ReactNode} headerActions - Optional action buttons or components to be displayed in the header.
 * @param {ReactNode} children - Content to be displayed in the SidePanel body.
 * @param {ReactNode} footer - Optional footer content to be displayed as a fixed bottom footer.
 * @param {string} width - Width variant of the SidePanel.
 * @param {boolean} closeOnBackdropClick - Whether clicking backdrop should close the panel.
 * @param {string} animation - Animation type for the panel (slide, fade, or scale).
 * @param {string} ariaLabelledBy - ID of the element that labels the panel.
 * @param {string} ariaDescribedBy - ID of the element that describes the panel.
 * @param {string} closeAriaLabel - Accessibility label for the close button.
 */
const SidePanel: React.FC<SidePanelProps> = ({
  isOpen,
  onClose,
  header,
  headerActions,
  children,
  footer,
  width = "lg",
  closeOnBackdropClick = true,
  animation = "slide",
  ariaLabelledBy = "",
  ariaDescribedBy = "",
  closeAriaLabel = "",
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const [shouldRender, setShouldRender] = useState(false);
  const sidePanelRef = useRef<HTMLElement>(null);
  const previousActiveElementRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      // Store the currently focused element
      previousActiveElementRef.current = document.activeElement as HTMLElement;

      setShouldRender(true);
      // Small delay to ensure the component is mounted before starting animation
      const timer = setTimeout(() => {
        setIsVisible(true);
        // Focus the panel after it's visible
        if (sidePanelRef.current) {
          sidePanelRef.current.focus();
        }
      }, 10);
      return () => clearTimeout(timer);
    } else {
      setIsVisible(false);
      // Keep the component mounted during the closing animation
      // Use the same duration as the CSS transition (300ms)
      const timer = setTimeout(() => {
        setShouldRender(false);
        // Restore focus to the previously active element
        if (previousActiveElementRef.current) {
          previousActiveElementRef.current.focus();
        }
      }, 300);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === "Escape" && !event.defaultPrevented) {
      onClose();
    }
  };

  const getWidthClass = () => {
    switch (width) {
      case "sm":
        return "w-full sm:w-80 md:w-96";
      case "md":
        return "w-full sm:w-96 md:w-[32rem] lg:w-[40rem]";
      case "lg":
        return "w-full sm:w-[32rem] md:w-[48rem] lg:w-[60vw] xl:max-w-[1200px]";
      case "xl":
        return "w-full sm:w-[40rem] md:w-[56rem] lg:w-[80vw] xl:w-[85vw] xl:max-w-[1400px]";
      case "full":
        return "w-full";
      default:
        return "w-full sm:w-[32rem] md:w-[48rem] lg:w-[77.2vw] xl:max-w-[1200px]";
    }
  };

  const getAnimationClasses = () => {
    switch (animation) {
      case "fade":
        return {
          transition: "transition-opacity duration-300 ease-in-out",
          visible: "opacity-100",
          hidden: "opacity-0",
        };
      case "scale":
        return {
          transition: "transition-all duration-300 ease-in-out transform-gpu",
          visible: "opacity-100 scale-100",
          hidden: "opacity-0 scale-95",
        };
      case "slide":
      default:
        return {
          transition: "transition-all duration-300 ease-in-out transform-gpu",
          visible: "translate-x-0 opacity-100",
          hidden: "translate-x-full opacity-0",
        };
    }
  };

  // Handle backdrop click
  const handleBackdropClick = () => {
    if (closeOnBackdropClick) {
      onClose();
    }
  };

  // Don't render if not needed
  if (!shouldRender) {
    return null;
  }

  const animationClasses = getAnimationClasses();

  return (
    <>
      {/* Backdrop - only show if onClose is provided */}
      <div
        className={`fixed inset-0 z-40 bg-black/30 transition-opacity duration-300 ease-in-out ${
          isVisible ? "opacity-100" : "opacity-0"
        }`}
        onClick={handleBackdropClick}
        aria-hidden="true"
      ></div>

      {/* SidePanel Panel */}
      <aside
        ref={sidePanelRef}
        className={`fixed top-0 right-0 h-full ${getWidthClass()} z-50 bg-white shadow-2xl transition-[width] duration-300 ease-in-out ${
          animationClasses.transition
        } ${isVisible ? animationClasses.visible : animationClasses.hidden}`}
        aria-labelledby={ariaLabelledBy}
        aria-describedby={ariaDescribedBy}
        tabIndex={-1}
        onKeyDown={handleKeyDown}
      >
        <div className="flex h-full flex-col">
          {/* SidePanel Header */}
          <header className="flex items-center justify-between p-4">
            <div className="flex-1" id={ariaLabelledBy}>
              {header}
            </div>
            <div className="flex items-center gap-2">
              {headerActions}
              <IconButton
                icon={<CloseIcon />}
                onClick={onClose}
                isRounded
                aria-label={closeAriaLabel}
              />
            </div>
          </header>

          {/* SidePanel Content */}
          <div
            className={`flex-1 overflow-y-auto px-6 ${footer ? "pb-0" : ""}`}
            id={ariaDescribedBy}
          >
            {children}
          </div>

          {/* SidePanel Footer */}
          {footer && <footer className="bg-white p-4">{footer}</footer>}
        </div>
      </aside>
    </>
  );
};

export default SidePanel;
export type { SidePanelProps };
