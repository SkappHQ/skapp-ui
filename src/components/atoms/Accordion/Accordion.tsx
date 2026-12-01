import React, { useId, useState } from "react";
import ChevronDown from "../../../icons/ChevronDown";
import { Card } from "../Card";

interface AccordionProps {
  accordionHeader: React.ReactNode;
  expandedContainer: React.ReactNode;
  defaultOpen?: boolean;
  open?: boolean;
  className?: string;
  ariaLabel?: string;
  id?: string;
  expandIcon?: {
    show: boolean;
    icon?: React.ReactElement;
    showIconWhenOpen?: boolean;
  };

  onExpandChange?: (isExpanded: boolean) => void;
  style?: React.CSSProperties;
}

const Accordion = ({
  accordionHeader,
  expandedContainer,
  defaultOpen = false,
  open,
  className,
  ariaLabel,
  id,
  style,
  expandIcon = { show: true, showIconWhenOpen: true, icon: <ChevronDown /> },
  onExpandChange,
}: AccordionProps) => {
  const [internalOpen, setInternalOpen] = useState(defaultOpen);

  const isOpen = open !== undefined ? open : internalOpen;

  const accordionId = useId();
  const buttonId = id ? `${id}-button` : `${accordionId}-button`;
  const contentId = id ? `${id}-content` : `${accordionId}-content`;

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      const newIsOpen = !isOpen;

      if (open === undefined) {
        setInternalOpen(newIsOpen);
      }
      onExpandChange?.(newIsOpen);
    }
  };

  return (
    <div
      className="cursor-pointer rounded-lg focus:ring-2 focus:ring-offset-2 focus:outline-none"
      tabIndex={0}
      role="button"
      aria-expanded={isOpen}
      aria-controls={contentId}
      aria-label={ariaLabel}
      onClick={() => {
        const newIsOpen = !isOpen;

        if (open === undefined) {
          setInternalOpen(newIsOpen);
        }
        onExpandChange?.(newIsOpen);
      }}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          const newIsOpen = !isOpen;

          if (open === undefined) {
            setInternalOpen(newIsOpen);
          }
          onExpandChange?.(newIsOpen);
        }
      }}
    >
      <Card
        style={style}
        className={`${!internalOpen ? "cursor-pointer" : ""} ${className || ""} overflow-hidden !p-0`}
      >
        <div className="group w-full rounded-t-lg transition-colors">
          <button
            id={buttonId}
            onClick={() => {
              const newIsOpen = !isOpen;

              if (open === undefined) {
                setInternalOpen(newIsOpen);
              }
              onExpandChange?.(newIsOpen);
            }}
            aria-expanded={isOpen}
            aria-controls={contentId}
            aria-label={ariaLabel}
            className="flex w-full cursor-pointer items-center justify-between p-4 text-left focus:outline-none"
            tabIndex={-1}
          >
            <div className="flex-1">{accordionHeader}</div>
            {expandIcon.show && (
              <div
                className={`ml-2 transform transition-transform duration-300 ${isOpen ? "rotate-180" : "rotate-0"}`}
              >
                {expandIcon.icon}
              </div>
            )}
          </button>
        </div>
        <div
          id={contentId}
          role="region"
          aria-labelledby={buttonId}
          className={`overflow-hidden ${isOpen ? "max-h-[2000px]" : "max-h-0"}`}
          style={{
            borderTop: isOpen ? "1px solid #F3F4F6" : "0px solid transparent",
            transition: isOpen
              ? "max-height 300ms cubic-bezier(0.4, 0, 0.2, 1), border-color 300ms ease-in-out"
              : "max-height 300ms cubic-bezier(0.4, 0, 0.2, 1), border-color 300ms ease-in-out",
          }}
        >
          <div
            className="p-4"
            style={{
              opacity: isOpen ? 1 : 0,
              transform: isOpen ? "translateY(0)" : "translateY(-5px)",
              transition:
                "opacity 200ms ease-in-out, transform 300ms ease-in-out",
              position: "relative",
              transitionDelay: isOpen ? "0ms" : "0ms",
            }}
          >
            {expandedContainer}
          </div>
        </div>
      </Card>
    </div>
  );
};

export default Accordion;
export type { AccordionProps };
