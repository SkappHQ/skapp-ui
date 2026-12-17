import React, { useMemo } from "react";
import Badge from "../../atoms/Badge/Badge";
import Button from "../../atoms/Button/Button";
import IconButton from "../../atoms/IconButton/IconButton";

type IconAsElement = React.ReactElement<React.SVGProps<SVGSVGElement>>;

export interface ProjectOptions {
  id: string;
  img: string;
  name: string;
}

export interface NavigationItems {
  id: string;
  label: string;
  icon: React.ReactNode;
  selected: boolean;
  href: string;
  isVisible: boolean;
  onClick?: () => void;
  badge?: string;
}

export interface NavigationalPanelProps {
  items: NavigationItems[];
  currentProject: ProjectOptions;
  isCollapsed: boolean;
  actionButtonProps?: {
    content: React.ReactNode;
    buttonProps?: React.ComponentProps<typeof Button>;
  };
  actionIconButtonProps?: {
    iconButtonProps?: React.ComponentProps<typeof IconButton>;
  };
}

const NavigationalPanel: React.FC<NavigationalPanelProps> = ({
  items,
  currentProject,
  isCollapsed,
  actionButtonProps,
  actionIconButtonProps,
}) => {
  const dynamicStyles = useMemo(() => {
    if (isCollapsed) {
      return {
        wrapper: "w-[70px] px-[16px]", // Updated to match Figma width
        header: "w-0 opacity-0",
        listItem: {
          wrapper: "w-[38px] px-[7px] py-[12px]",
          label: "w-0 opacity-0",
        },
      };
    } else {
      return {
        wrapper: "w-[260px] px-[16px]", // Reduced width for better proportion
        header: "w-full opacity-100",
        listItem: {
          wrapper: "w-full px-[16px] py-[12px]",
          label: "w-auto opacity-100",
        },
        actionButton: {
          wrapper: "w-full",
          content: "w-full opacity-100",
        },
      };
    }
  }, [isCollapsed]);

  return (
    <div
      id="sidebar"
      className={`flex h-full flex-col transition-all duration-300 ease-in-out ${dynamicStyles.wrapper}`}
      style={{
        paddingTop: "44px", // Match Figma padding-top
        paddingBottom: "80px", // Match Figma padding-bottom
        boxShadow: `
          0px 4px 10px 0px #0000000F,
          0px 40px 24px 0px #00000008,
          0px 71px 28px 0px #00000003,
          0px 110px 31px 0px #00000000
        `,
      }}
    >
      {/* Project Header - Increased size */}
      <div
        className="mb-[60px] flex h-[56px] flex-row items-center justify-between px-4"
        role="banner"
      >
        <div
          className={`flex flex-row items-center gap-[16px] transition-all duration-300 ease-in-out ${dynamicStyles.header}`}
        >
          <img
            src={currentProject.img}
            alt={currentProject.name}
            className="h-8 w-8 flex-shrink-0 rounded-[3px]" // Increased from h-6 w-6 to h-8 w-8
          />
          <span
            className="max-w-[160px] overflow-hidden text-ellipsis whitespace-nowrap"
            style={{
              fontFamily: "var(--app-font)",
              fontWeight: 600,
              fontSize: "20px",
              lineHeight: "150%",
              letterSpacing: "0%",
            }}
          >
            {currentProject.name}
          </span>
        </div>
      </div>
      <nav aria-label="Main navigation">
        <ul className="flex flex-grow flex-col gap-2">
          {items.map((item) => (
            <li
              key={item.id}
              tabIndex={0}
              className={`flex cursor-pointer flex-row items-center gap-[12px] overflow-hidden rounded-sm transition-all duration-300 ease-in-out ${
                item.selected
                  ? "bg-primary-background text-primary-text"
                  : "hover:bg-gray-100"
              } ${dynamicStyles.listItem.wrapper}`}
              onClick={item.onClick}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  item.onClick?.();
                }
              }}
            >
              <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center">
                {React.cloneElement(item.icon as IconAsElement, {
                  width: 24,
                  height: 24,
                })}
              </span>
              <span
                className={`flex items-center gap-2 whitespace-nowrap transition-all duration-300 ease-in-out ${dynamicStyles.listItem.label}`}
                style={{
                  fontFamily: "var(--app-font)",
                  fontWeight: 400,
                  fontSize: "14px",
                  lineHeight: "100%",
                  letterSpacing: "0%",
                }}
              >
                {item.label}
                {item.badge && (
                  <Badge
                    size="xs"
                    backgroundColor="bg-gradient-to-b from-primary-text to-primary"
                    textColor="text-white"
                  >
                    {item.badge}
                  </Badge>
                )}
              </span>
            </li>
          ))}
        </ul>
      </nav>
      {actionButtonProps && actionIconButtonProps && (
        <div
          className={`justify-cener relative mt-auto flex items-center transition-all duration-300 ease-in-out`}
        >
          {/* Icon Button - shown when collapsed */}
          {actionIconButtonProps && (
            <div
              className={`absolute flex w-full items-center justify-center ${isCollapsed ? "scale-100 opacity-100 transition-all delay-150 duration-300 ease-in-out" : "pointer-events-none scale-95 opacity-0 transition-all duration-150 ease-in-out"}`}
            >
              {actionIconButtonProps.iconButtonProps?.icon && (
                <IconButton {...actionIconButtonProps.iconButtonProps} />
              )}
            </div>
          )}

          {/* Regular Button - shown when expanded */}
          {actionButtonProps && (
            <div
              className={`flex w-full items-center justify-center ${isCollapsed ? "pointer-events-none scale-95 opacity-0 transition-all duration-150 ease-in-out" : "scale-100 opacity-100 transition-all delay-150 duration-300 ease-in-out"}`}
            >
              <Button {...actionButtonProps.buttonProps} className="w-48">
                {actionButtonProps.content}
              </Button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default NavigationalPanel;
