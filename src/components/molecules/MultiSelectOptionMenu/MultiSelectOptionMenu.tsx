import * as React from "react";
import { createPortal } from "react-dom";

interface IconProps extends React.SVGProps<SVGSVGElement> {
  className?: string;
}

export interface MultiSelectOptionMenuItemProps {
  id: string;
  content: React.ReactNode;
  onClick: () => void;
  activeBehavior?: string;
}

export interface MultiSelectOptionMenuProps {
  id: string;
  position?: "top-right" | "top-left" | "bottom-right" | "bottom-left";
  menuItems?: MultiSelectOptionMenuItemProps[];
  icon?: React.ReactElement<IconProps>;
  anchorButton?: React.ButtonHTMLAttributes<HTMLButtonElement>;
  className?: {
    wrapper?: string;
    anchorElement?: string;
    multiSelectOptionMenu?: {
      wrapper?: string;
      container?: string;
      menuItem?: {
        container?: string;
      };
    };
  };
}

const MultiSelectOptionMenu: React.FC<MultiSelectOptionMenuProps> = ({
  id,
  position = "bottom-right",
  anchorButton,
  menuItems,
  icon,
  className,
}) => {
  const menuRef = React.useRef<HTMLDivElement>(null);
  const menuButtonRef = React.useRef<HTMLButtonElement>(null);
  const menuItemsRef = React.useRef<(HTMLLIElement | null)[]>([]);
  const popupRef = React.useRef<HTMLDivElement>(null);

  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const [focusedItemIndex, setFocusedItemIndex] = React.useState(0);
  const [menuPosition, setMenuPosition] = React.useState({ top: 0, left: 0 });

  const positionClasses = React.useMemo(() => {
    switch (position) {
      case "top-right":
        return "mb-1";
      case "top-left":
        return "mb-1";
      case "bottom-right":
        return "mt-1";
      case "bottom-left":
        return "mt-1";
      default:
        return "mt-1";
    }
  }, [position]);

  const defaultClassName = React.useMemo(
    () => ({
      wrapper: "relative",
      anchorElement:
        "w-6 h-6 flex items-center justify-center rounded-full transition-colors cursor-pointer",
      multiSelectOptionMenu: {
        wrapper: `fixed z-50 drop-shadow-lg bg-white w-max rounded-[12px] flex flex-col overflow-hidden ${positionClasses}`,
        container: "flex flex-col w-max overflow-hidden",
        menuItem: {
          container:
            "flex flex-row px-4 py-3 w-full items-center justify-start cursor-pointer disabled:cursor-not-allowed hover:bg-gray-50 focus-visible:outline-black focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline",
        },
      },
    }),
    [positionClasses],
  );

  const calculateMenuPosition = React.useCallback(() => {
    if (!menuButtonRef.current) return { top: 0, left: 0 };

    const buttonRect = menuButtonRef.current.getBoundingClientRect();

    let top = 0;
    let left = 0;

    switch (position) {
      case "top-right":
        top = buttonRect.top - 8; // mb-1 equivalent, menu will appear above
        left = buttonRect.right - 24; // right-6 equivalent
        break;
      case "top-left":
        top = buttonRect.top - 8; // mb-1 equivalent, menu will appear above
        left = buttonRect.left + 24; // left-6 equivalent
        break;
      case "bottom-right":
        top = buttonRect.bottom + 8; // mt-1 equivalent
        left = buttonRect.right - 24; // right-6 equivalent
        break;
      case "bottom-left":
        top = buttonRect.bottom + 8; // mt-1 equivalent
        left = buttonRect.left + 24; // left-6 equivalent
        break;
      default:
        top = buttonRect.bottom + 8; // mt-1 equivalent
        left = buttonRect.right - 24; // right-6 equivalent
    }

    return { top, left };
  }, [position]);

  const handleMenuClick = () => {
    if (!isMenuOpen) {
      const newPosition = calculateMenuPosition();
      setMenuPosition(newPosition);
    }
    setIsMenuOpen(!isMenuOpen);
    setFocusedItemIndex(0);
    requestAnimationFrame(() => {
      if (menuItemsRef.current[0]) {
        menuItemsRef.current[0].focus();
      }
    });
  };

  const handleMenuKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      if (!isMenuOpen) {
        handleMenuClick();
      }
    }
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
    setFocusedItemIndex(0);
    if (menuButtonRef.current) {
      menuButtonRef.current.focus();
    }
  };

  const handlePopupKeyDown = (event: React.KeyboardEvent) => {
    switch (event.key) {
      case "Tab": {
        event.preventDefault();
        if (event.shiftKey) {
          // Shift+Tab: Move to previous item
          const prevIndex =
            focusedItemIndex > 0
              ? focusedItemIndex - 1
              : (menuItems?.length ?? 0) - 1;
          setFocusedItemIndex(prevIndex);
          menuItemsRef.current[prevIndex]?.focus();
        } else {
          // Tab: Move to next item
          const nextIndex =
            focusedItemIndex < (menuItems?.length ?? 0) - 1
              ? focusedItemIndex + 1
              : 0;
          setFocusedItemIndex(nextIndex);
          menuItemsRef.current[nextIndex]?.focus();
        }
        break;
      }

      case "Enter":
      case " ": {
        event.preventDefault();
        const currentItem = menuItems?.[focusedItemIndex];
        const currentMenuItemElement = menuItemsRef.current[focusedItemIndex];

        if (currentMenuItemElement) {
          const checkbox = currentMenuItemElement.querySelector(
            '[role="checkbox"]',
          ) as HTMLElement;
          if (checkbox) {
            checkbox.click();
          }
        }

        if (currentItem?.onClick) {
          currentItem.onClick();
        }
        break;
      }

      case "Escape": {
        event.preventDefault();
        closeMenu();
        break;
      }
    }
  };

  const handleMenuItemClick = (onClick: () => void) => () => {
    onClick();
  };

  React.useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        menuRef.current &&
        popupRef.current &&
        event.target &&
        !menuRef.current.contains(event.target as Node) &&
        !popupRef.current.contains(event.target as Node)
      ) {
        closeMenu();
      }
    };

    if (isMenuOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isMenuOpen]);

  return (
    <div
      id={`${id}-multi-select-option-wrapper`}
      ref={menuRef}
      className={`${defaultClassName.wrapper} ${className?.wrapper}`}
    >
      <button
        ref={menuButtonRef}
        id={`${id}-multi-select-option-anchor-element`}
        className={`${defaultClassName.anchorElement} ${className?.anchorElement}`}
        onClick={handleMenuClick}
        onKeyDown={handleMenuKeyDown}
        {...anchorButton}
      >
        {icon}
      </button>
      {isMenuOpen &&
        createPortal(
          <div
            role="dialog"
            ref={popupRef}
            id={`${id}-multi-select-option-menu-wrapper`}
            onKeyDown={handlePopupKeyDown}
            className={`${defaultClassName.multiSelectOptionMenu.wrapper} ${className?.multiSelectOptionMenu?.wrapper}`}
            style={{
              top: `${menuPosition.top}px`,
              left: `${menuPosition.left}px`,
              transform:
                `${position.startsWith("top") ? "translateY(-100%)" : ""} ${position.endsWith("right") ? "translateX(-100%)" : ""}`.trim(),
            }}
          >
            <ul
              role="menu"
              className={`${defaultClassName.multiSelectOptionMenu.container} ${className?.multiSelectOptionMenu?.container}`}
            >
              {menuItems?.map(
                (item: MultiSelectOptionMenuItemProps, index: number) => (
                  <li
                    tabIndex={0}
                    role="menuitem"
                    key={item.id}
                    ref={(el) => {
                      menuItemsRef.current[index] = el;
                    }}
                    className={`${defaultClassName.multiSelectOptionMenu?.menuItem?.container} ${className?.multiSelectOptionMenu?.menuItem?.container} ${item.activeBehavior}`}
                    onClick={handleMenuItemClick(item.onClick)}
                  >
                    {item.content}
                  </li>
                ),
              )}
            </ul>
          </div>,
          document.body,
        )}
    </div>
  );
};

export default MultiSelectOptionMenu;
