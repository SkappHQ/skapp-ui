import * as React from "react";
import { useCallback, useRef } from "react";

interface SwimLaneHeaderProps {
  title: string;
  color: string;
  colorClasses: Record<string, string>;
  taskCount: number;
  ariaLabelTaskCount?: string;
}

const SwimLaneHeader: React.FC<SwimLaneHeaderProps> = ({
  title,
  color,
  colorClasses,
  taskCount,
  ariaLabelTaskCount,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);

  const handleKeyDown = useCallback((event: React.KeyboardEvent) => {
    if (!containerRef.current) return;

    if (['ArrowRight', 'ArrowLeft', 'Tab'].includes(event.key)) {
      const focusableElements = containerRef.current.querySelectorAll('[tabindex="0"]');
      const currentFocusIndex = Array.from(focusableElements).findIndex(
        (el) => el === document.activeElement
      );

      switch (event.key) {
        case 'ArrowRight':
          event.preventDefault();
          if (currentFocusIndex < focusableElements.length - 1) {
            (focusableElements[currentFocusIndex + 1] as HTMLElement).focus();
          }
          break;
        case 'ArrowLeft':
          event.preventDefault();
          if (currentFocusIndex > 0) {
            (focusableElements[currentFocusIndex - 1] as HTMLElement).focus();
          }
          break;
      }
    }
  }, []);

  const handleHeaderFocus = useCallback((event: React.FocusEvent) => {
    if (event.target === containerRef.current) {
      event.currentTarget.scrollIntoView({
        behavior: 'smooth',
        block: 'nearest',
        inline: 'nearest'
      });
    }
  }, []);

  return (
    <div 
      ref={containerRef}
      className="self-stretch flex-1 pt-2 px-2 bg-[var(--color-secondary-background)] rounded-lg outline outline-1 outline-offset-[-1px] outline-[var(--color-secondary-accent)] flex flex-col justify-start items-center gap-4 overflow-hidden transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:shadow-lg"
      role="region"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onFocus={handleHeaderFocus}
    >
      <div className="w-full flex flex-col justify-start items-start gap-3 mb-2">
        <div className={`self-stretch h-1.5 ${colorClasses[color]} rounded-[3px]`} aria-hidden="true" />
        <div className="self-stretch inline-flex justify-start items-start gap-2.5">
          <div className="flex-1 pl-1 inline-flex flex-col justify-start items-start gap-2.5">
            <h2 
              className="justify-center text-black subtitle1 capitalize leading-loose tracking-tight focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 rounded transition-all duration-200"
            >
              {title}
            </h2>
          </div>
          <div 
            className="px-3 py-2 bg-[var(--color-secondary-accent)] rounded-[64px] flex justify-center items-center gap-2 overflow-hidden focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all duration-200"
            role="status"
            aria-label={ariaLabelTaskCount}
          >
            <div className="justify-start text-secondary-text body3 font-medium leading-none">
              {taskCount}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SwimLaneHeader;
export type { SwimLaneHeaderProps };
