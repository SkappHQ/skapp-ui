import React from "react";
import MenuIcon from "../../../icons/MenuIcon";
import { Avatar, IconButton } from "../../atoms";
import type { AvatarProps, IconButtonProps } from "../../atoms";

export interface AppBarProps {
  menuItems: {
    id: string;
    label: string;
    src?: string;
    icon?: React.ReactNode;
    type: "icon" | "image";
    href?: string;
    onClick?: (event?: React.MouseEvent) => void;
    selected: boolean;
  }[];
  logo: {
    src: string | undefined;
    alt: string;
    onClick?: () => void;
  };
  children?: React.ReactNode;
  avatar?: AvatarProps;
  navigationPanelIcon?: IconButtonProps;
  maxVisibleItems?: number;
  viewAllButtonProps?: React.ButtonHTMLAttributes<HTMLButtonElement>;
}

const AppBar: React.FC<AppBarProps> = ({
  avatar,
  menuItems,
  logo,
  children,
  navigationPanelIcon,
  maxVisibleItems,
  viewAllButtonProps,
}) => {
  const menuButtonRef = React.useRef<HTMLButtonElement>(null);
  const menuItemsRef = React.useRef<(HTMLElement | null)[]>([]);
  const popupRef = React.useRef<HTMLDivElement>(null);

  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const [focusedItemIndex, setFocusedItemIndex] = React.useState(0);

  const clampedMaxVisibleItems =
    maxVisibleItems !== undefined && maxVisibleItems > 0
      ? maxVisibleItems
      : undefined;

  const hasOverflow =
    clampedMaxVisibleItems !== undefined &&
    menuItems.length > clampedMaxVisibleItems;
  const visibleItems = hasOverflow
    ? menuItems.slice(0, clampedMaxVisibleItems)
    : menuItems;

  const totalFocusableCount =
    visibleItems.length + (hasOverflow && viewAllButtonProps ? 1 : 0);

  const handleMenuClick = () => {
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

  const handlePopupKeyDown = (event: React.KeyboardEvent) => {
    switch (event.key) {
      case "Tab": {
        event.preventDefault();
        if (event.shiftKey) {
          // Shift+Tab: Move to previous item
          const prevIndex =
            focusedItemIndex > 0
              ? focusedItemIndex - 1
              : totalFocusableCount - 1;
          setFocusedItemIndex(prevIndex);
          menuItemsRef.current[prevIndex]?.focus();
        } else {
          // Tab: Move to next item
          const nextIndex =
            focusedItemIndex < totalFocusableCount - 1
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
        if (focusedItemIndex < visibleItems.length) {
          const currentItem = visibleItems[focusedItemIndex];
          if (currentItem?.onClick) {
            currentItem.onClick();
          }
        } else {
          menuItemsRef.current[focusedItemIndex]?.click();
        }
        closeMenu();
        break;
      }

      case "Escape": {
        event.preventDefault();
        closeMenu();
        break;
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

  React.useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        isMenuOpen &&
        popupRef.current &&
        menuButtonRef.current &&
        !popupRef.current.contains(event.target as Node) &&
        !menuButtonRef.current.contains(event.target as Node)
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
      id="appbar"
      className="flex h-[60px] w-full flex-col border-b border-gray-200"
    >
      <div className="flex h-[60px] w-full min-w-0 items-center justify-between px-4">
        <div className="flex min-w-0 items-center gap-[16px]">
          {navigationPanelIcon && <IconButton {...navigationPanelIcon} />}
          {menuItems.length > 0 && (
            <div className="relative">
              <button
                ref={menuButtonRef}
                id="app-bar-menu-icon-button"
                className="focus:ring-in set-2 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full transition-colors hover:bg-gray-100 focus:ring-2 focus:ring-black focus:outline-none"
                onClick={handleMenuClick}
                onKeyDown={handleMenuKeyDown}
                aria-haspopup="true"
                aria-expanded={isMenuOpen}
                aria-controls="app-bar-popup"
                aria-label="Open navigation"
              >
                <MenuIcon />
              </button>
              {isMenuOpen && (
                <div
                  ref={popupRef}
                  id="app-bar-popup"
                  className="absolute top-12 left-0 z-50 w-80 overflow-hidden rounded-[12px] bg-white p-2 shadow-lg"
                  onKeyDown={handlePopupKeyDown}
                  role="dialog"
                  aria-labelledby="app-bar-menu-icon-button"
                >
                  <ul
                    className="flex flex-col"
                    role="menu"
                    aria-label="navigation menu"
                  >
                    {visibleItems.map((item, index) => (
                      <li key={item.id} role="none">
                        <a
                          ref={(el) => {
                            menuItemsRef.current[index] = el;
                          }}
                          href={item.href}
                          tabIndex={0}
                          role="menuitem"
                          aria-current={item.selected}
                          className={`group flex w-full cursor-pointer flex-row items-center gap-3 rounded-[12px] px-2 py-3 text-[16px] no-underline ${
                            item.selected
                              ? "bg-primary-background text-primary-text"
                              : "hover:bg-secondary-background"
                          }`}
                          onClick={() => {
                            closeMenu();
                          }}
                        >
                          <div
                            className={`flex h-[36px] w-[36px] flex-shrink-0 items-center justify-center overflow-hidden rounded-sm ${item.selected ? "bg-primary-background" : "bg-gray-50"}`}
                          >
                            {item.type === "icon" ? (
                              item.icon
                            ) : (
                              <img
                                aria-hidden="true"
                                src={item.src}
                                alt={item.label}
                                className="h-full w-full object-cover"
                              />
                            )}
                          </div>
                          <span className="body1 truncate" title={item.label}>
                            {item.label}
                          </span>
                        </a>
                      </li>
                    ))}
                    {hasOverflow && viewAllButtonProps && (
                      <li role="none">
                        <button
                          type="button"
                          {...viewAllButtonProps}
                          ref={(el) => {
                            menuItemsRef.current[visibleItems.length] = el;
                          }}
                          tabIndex={0}
                          onClick={(e) => {
                            viewAllButtonProps.onClick?.(e);
                            closeMenu();
                          }}
                          role="menuitem"
                        />
                      </li>
                    )}
                  </ul>
                </div>
              )}
            </div>
          )}
          {logo.src &&
            (logo.onClick ? (
              <button
                onClick={logo.onClick}
                className="cursor-pointer border-none bg-transparent p-0 transition-opacity"
              >
                <img
                  src={logo.src}
                  alt={logo.alt}
                  className="h-10 w-auto object-contain"
                />
              </button>
            ) : (
              <img
                src={logo.src}
                alt={logo.alt}
                className="h-10 w-auto object-contain"
              />
            ))}
        </div>

        {/* Keep children and avatar in the same row across all screen sizes */}
        <div className="flex min-w-0 flex-1 items-center justify-end gap-2 sm:gap-4">
          {/* Children container with responsive sizing */}
          <div className="flex min-w-0 items-center">{children}</div>
          {avatar && (
            <div className="flex flex-shrink-0 items-center">
              <Avatar size="sm" {...avatar} />
            </div>
          )}
        </div>
      </div>

      {/* Remove the second row that was causing the responsive wrap */}
    </div>
  );
};

export default AppBar;
