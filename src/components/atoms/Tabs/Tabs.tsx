import * as React from "react";

export interface TabItem {
  id: string;
  label: React.ReactNode;
  disabled?: boolean;
}

type TabSize = "sm" | "md" | "lg";

export interface TabsProps {
  tabs: TabItem[];
  activeTabId: string;
  onTabChange: (tabId: string) => void;
  size?: TabSize;
  className?: string;
  ariaLabel?: string;
}

/**
 * A flexible Tabs component for navigation between different content sections
 *
 * @param tabs - Array of tab items with id, label, and optional disabled state
 * @param activeTabId - ID of the currently active tab
 * @param onTabChange - Callback function called when a tab is clicked
 * @param size - Size variant of the tabs (default: "md")
 * @param className - Additional CSS classes for styling
 * @param ariaLabel - Accessible label for the tab list
 * @returns TSX.Element - Rendered tabs component
 */
const Tabs: React.FC<TabsProps> = ({
  tabs,
  activeTabId,
  onTabChange,
  size = "md",
  className = "",
  ariaLabel,
}) => {
  const getSizeStyles = (tabSize: TabSize): string => {
    switch (tabSize) {
      case "sm":
        return "px-3 py-1 body3";
      case "lg":
        return "px-6 py-3 body1";
      case "md":
      default:
        return "px-5 py-2 body2";
    }
  };

  const baseTabStyles = `inline-flex justify-center items-center gap-2 cursor-pointer transition-colors duration-150 ease-in-out focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-text focus-visible:ring-offset-2 border-b-2`;

  const activeTabStyles = `bg-primary-background text-primary-text border-primary-text`;

  const inactiveTabStyles = `bg-secondary-background text-black font-normal hover:bg-tertiary-background hover:text-secondary-text border-transparent`;

  const disabledTabStyles = `bg-secondary-background opacity-50 cursor-not-allowed text-secondary-text hover:bg-secondary-background border-transparent`;

  const handleTabClick = (tab: TabItem) => {
    if (!tab.disabled) {
      onTabChange(tab.id);
    }
  };

  const getEnabledTabIndices = () => {
    return tabs
      .map((tab, index) => ({ tab, index }))
      .filter(({ tab }) => !tab.disabled)
      .map(({ index }) => index);
  };

  // Refs for each tab
  const tabRefs = React.useRef<(HTMLDivElement | null)[]>([]);
  const [focusIndex, setFocusIndex] = React.useState<number | null>(null);

  React.useEffect(() => {
    if (focusIndex !== null && tabRefs.current[focusIndex]) {
      tabRefs.current[focusIndex]?.focus();
    }
  }, [focusIndex]);

  const handleKeyDown = (
    event: React.KeyboardEvent,
    tab: TabItem,
    currentIndex: number,
  ) => {
    const enabledIndices = getEnabledTabIndices();
    const currentEnabledIndex = enabledIndices.indexOf(currentIndex);

    switch (event.key) {
      case "Enter":
      case " ":
        event.preventDefault();
        handleTabClick(tab);
        break;

      case "ArrowRight":
      case "ArrowDown": {
        event.preventDefault();
        let nextIndex;
        if (currentEnabledIndex < enabledIndices.length - 1) {
          nextIndex = enabledIndices[currentEnabledIndex + 1];
        } else {
          nextIndex = enabledIndices[0];
        }
        onTabChange(tabs[nextIndex].id);
        setFocusIndex(nextIndex);
        break;
      }

      case "ArrowLeft":
      case "ArrowUp": {
        event.preventDefault();
        let prevIndex;
        if (currentEnabledIndex > 0) {
          prevIndex = enabledIndices[currentEnabledIndex - 1];
        } else {
          prevIndex = enabledIndices[enabledIndices.length - 1];
        }
        onTabChange(tabs[prevIndex].id);
        setFocusIndex(prevIndex);
        break;
      }

      case "Home": {
        event.preventDefault();
        const firstIndex = enabledIndices[0];
        onTabChange(tabs[firstIndex].id);
        setFocusIndex(firstIndex);
        break;
      }

      case "End": {
        event.preventDefault();
        const lastIndex = enabledIndices[enabledIndices.length - 1];
        onTabChange(tabs[lastIndex].id);
        setFocusIndex(lastIndex);
        break;
      }
    }
  };

  return (
    <div className={`${className}`}>
      <div className="flex" role="tablist" aria-label={ariaLabel}>
        {tabs.map((tab, index) => {
          const isActive = tab.id === activeTabId;
          const isDisabled = tab.disabled;
          const isFirst = index === 0;
          const isLast = index === tabs.length - 1;

          const borderRadiusStyles = `${isFirst ? "rounded-tl-lg" : ""} ${isLast ? "rounded-tr-lg" : ""}`;

          const tabStyles =
            `${baseTabStyles} ${getSizeStyles(size)} ${isActive ? activeTabStyles : inactiveTabStyles} ${isDisabled ? disabledTabStyles : ""} ${borderRadiusStyles}`.trim();

          const ariaAttributes = {
            role: "tab" as const,
            tabIndex: isDisabled ? -1 : isActive ? 0 : -1,
            "aria-selected": isActive,
            "aria-disabled": isDisabled,
            id: `tab-${tab.id}`,
            "data-tab-index": index,
          };

          return (
            <div
              key={tab.id}
              ref={(el) => {
                tabRefs.current[index] = el;
              }}
              className={tabStyles}
              onClick={() => handleTabClick(tab)}
              onKeyDown={(event) => handleKeyDown(event, tab, index)}
              {...ariaAttributes}
            >
              <span>{tab.label}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Tabs;
