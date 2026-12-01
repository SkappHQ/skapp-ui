import * as React from "react";
import { VerticalThreeDotsIcon } from "../../../icons";
import { Popper, PopperPosition } from "../Popper";

interface IconProps extends React.SVGProps<SVGSVGElement> {
  className?: string;
}

interface MenuItemProps {
  id: string;
  label: string;
  onClick: () => void;
  icon?: {
    start?: React.ReactElement<IconProps>;
    end?: React.ReactElement<IconProps>;
  };
  activeBehavior?: string;
  labelTextColor?: string; // Individual text color for each menu item
}

interface KebabMenuProps {
  id: string;
  position?: PopperPosition;
  menuItems?: MenuItemProps[];
  anchorButton?: React.ButtonHTMLAttributes<HTMLButtonElement>;
  className?: {
    wrapper?: string;
    anchorElement?: string;
    kebabMenu?: {
      wrapper?: string;
      container?: string;
      menuItem?: {
        container?: string;
        label?: string;
        icon?: {
          start?: string;
          end?: string;
        };
      };
    };
  };
  isOpen?: boolean;
  onToggle?: (isOpen: boolean) => void;
  isFlip?: boolean;
}

const KebabMenu: React.FC<KebabMenuProps> = ({
  id,
  position = "bottom-end",
  anchorButton,
  menuItems,
  className,
  isOpen: externalIsOpen,
  onToggle,
  isFlip = false,
}) => {
  const menuButtonRef = React.useRef<HTMLButtonElement>(null);
  const menuItemsRef = React.useRef<(HTMLLIElement | null)[]>([]);

  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const [focusedItemIndex, setFocusedItemIndex] = React.useState(0);

  // Use external state if provided, otherwise use internal state
  const isOpen = externalIsOpen !== undefined ? externalIsOpen : isMenuOpen;

  // Use external toggle handler if provided, otherwise use internal state setter
  const toggleMenu = React.useCallback(
    (newIsOpen: boolean) => {
      if (onToggle) {
        onToggle(newIsOpen);
      } else {
        setIsMenuOpen(newIsOpen);
      }
    },
    [onToggle],
  );

  const defaultClassName = {
    wrapper: "",
    anchorElement:
      "w-8 h-8 flex items-center justify-center rounded-full hover:bg-tertiary-background transition-colors cursor-pointer",
    kebabMenu: {
      wrapper:
        "shadow-lg bg-white w-max rounded-[12px] flex flex-col overflow-hidden",
      container: "flex flex-col w-max overflow-hidden",
      menuItem: {
        container:
          "flex flex-row gap-3 px-4 py-3 w-full items-center justify-center cursor-pointer disabled:cursor-not-allowed hover:bg-secondary-background focus-visible:outline-black focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline",
        label: "w-full body2",
        icon: {
          start: "flex items-center justify-center min-w-4 size-4",
          end: "flex items-center justify-center min-w-4 size-4",
        },
      },
    },
  };

  const handleMenuClick = () => {
    toggleMenu(!isOpen);
    setFocusedItemIndex(0);
  };

  const handleMenuOpened = React.useCallback(() => {
    setFocusedItemIndex(0);
    menuItemsRef.current[0]?.focus();
  }, []);

  const handleMenuKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      if (!isOpen) {
        handleMenuClick();
      }
    }
  };

  const closeMenu = React.useCallback(() => {
    toggleMenu(false);
    setFocusedItemIndex(0);
  }, [toggleMenu]);

  const moveToItem = (index: number) => {
    setFocusedItemIndex(index);
    menuItemsRef.current[index]?.focus();
  };

  const moveToNextItem = () =>
    moveToItem(
      focusedItemIndex < (menuItems?.length ?? 0) - 1
        ? focusedItemIndex + 1
        : 0,
    );

  const moveToPreviousItem = () =>
    moveToItem(
      focusedItemIndex > 0
        ? focusedItemIndex - 1
        : (menuItems?.length ?? 0) - 1,
    );

  const handlePopupKeyDown = (event: React.KeyboardEvent) => {
    switch (event.key) {
      case "Tab": {
        event.preventDefault();
        if (event.shiftKey) {
          // Shift+Tab: Move to previous item
          moveToPreviousItem();
        } else {
          // Tab: Move to next item
          moveToNextItem();
        }
        break;
      }

      case "ArrowDown": {
        event.preventDefault();
        moveToNextItem();
        break;
      }

      case "ArrowUp": {
        event.preventDefault();
        moveToPreviousItem();
        break;
      }

      case "Enter":
      case " ": {
        event.preventDefault();
        const currentItem = menuItems?.[focusedItemIndex];
        if (currentItem?.onClick) {
          currentItem.onClick();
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

  const handleMenuItemClick =
    (onClick: () => void) => (e: React.MouseEvent) => {
      e.stopPropagation();
      e.preventDefault();
      onClick();
      closeMenu();
    };

  return (
    <div
      id={`${id}-kebab-wrapper`}
      className={`${defaultClassName.wrapper} ${className?.wrapper ?? ""}`}
    >
      <button
        ref={menuButtonRef}
        id={`${id}-kebab-anchor-element`}
        className={`${defaultClassName.anchorElement} ${className?.anchorElement ?? ""}`}
        onClick={(e) => {
          e.stopPropagation();
          handleMenuClick();
        }}
        onMouseDown={(e) => e.stopPropagation()}
        onKeyDown={(e) => {
          e.stopPropagation();
          handleMenuKeyDown(e);
        }}
        {...anchorButton}
      >
        <VerticalThreeDotsIcon />
      </button>
      <Popper
        anchorEl={menuButtonRef.current}
        open={isOpen}
        position={position}
        id={`${id}-kebab-menu-wrapper`}
        handleClose={() => closeMenu()}
        isFlip={isFlip}
        offset={4}
        viewportPadding={0}
        disableAutoFocus
        onOpened={handleMenuOpened}
        ariaRole="menu"
        wrapperClassName={`${defaultClassName.kebabMenu.wrapper} ${className?.kebabMenu?.wrapper ?? ""}`}
      >
        <div
          onKeyDown={(e) => {
            e.stopPropagation();
            handlePopupKeyDown(e);
          }}
        >
          <ul
            role="menu"
            className={`${defaultClassName.kebabMenu.container} ${className?.kebabMenu?.container ?? ""}`}
          >
            {menuItems?.map((item: MenuItemProps, index: number) => (
              <li
                tabIndex={0}
                role="menuitem"
                key={item.id}
                ref={(el) => {
                  menuItemsRef.current[index] = el;
                }}
                className={`${defaultClassName.kebabMenu?.menuItem?.container} ${className?.kebabMenu?.menuItem?.container ?? ""} ${item.activeBehavior ?? ""}`}
                onClick={handleMenuItemClick(item.onClick)}
              >
                {item.icon?.start && (
                  <div
                    className={`${defaultClassName.kebabMenu?.menuItem?.icon?.start} ${className?.kebabMenu?.menuItem?.icon?.start ?? ""}`}
                  >
                    {item.icon?.start}
                  </div>
                )}
                <p
                  className={`${defaultClassName.kebabMenu?.menuItem?.label} ${className?.kebabMenu?.menuItem?.label ?? ""} ${item.labelTextColor ?? ""}`}
                >
                  {item.label}
                </p>
                {item.icon?.end && (
                  <div
                    className={`${defaultClassName.kebabMenu?.menuItem?.icon?.end} ${className?.kebabMenu?.menuItem?.icon?.end ?? ""}`}
                  >
                    {item.icon?.end}
                  </div>
                )}
              </li>
            ))}
          </ul>
        </div>
      </Popper>
    </div>
  );
};

export default KebabMenu;
export type { KebabMenuProps, MenuItemProps };
