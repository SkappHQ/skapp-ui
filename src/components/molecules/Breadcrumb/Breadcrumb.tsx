import React from "react";

export interface BreadcrumbItem {
  label: string;
  onClick?: () => void;
}

export interface BreadcrumbProps {
  items: BreadcrumbItem[];
  ariaLabel?: string;
}

const Breadcrumb: React.FC<BreadcrumbProps> = ({ items, ariaLabel }) => {
  if (items.length === 0) return null;

  return (
    <nav
      aria-label={ariaLabel}
      className="flex min-w-0 flex-row items-center overflow-hidden"
    >
      <ol className="m-0 flex min-w-0 list-none flex-row items-center p-0">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;

          return (
            <li key={index} className="flex flex-row items-center">
              {index > 0 && (
                <span
                  aria-hidden="true"
                  className="text-tertiary-text body2 mx-1.5 leading-none select-none"
                >
                  /
                </span>
              )}
              {!isLast && item.onClick ? (
                <button
                  type="button"
                  onClick={item.onClick}
                  className="text-tertiary-text hover:text-primary-text body2 cursor-pointer hover:underline"
                >
                  {item.label}
                </button>
              ) : (
                <span
                  className={
                    isLast
                      ? "body2 whitespace-nowrap"
                      : "text-tertiary-text body2"
                  }
                  tabIndex={0}
                >
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
};

export default Breadcrumb;
