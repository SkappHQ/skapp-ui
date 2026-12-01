import * as React from "react";
import { Card, RadioButton } from "../../atoms";

type AccessType = "private" | "open";

interface ProjectAccessProps {
  type: AccessType;
  title: string;
  description: string;
  icon: React.ReactNode;
  className?: string;
  onSelect?: (type: AccessType) => void;
  isSelected?: boolean;
  ariaLabel?: string;
}

/**
 * A ProjectAccess component that displays project access type with icon and description
 *
 * @param type - The access type ("private" or "open")
 * @param title - The title to display
 * @param description - The description to display
 * @param icon - The icon to display
 * @param className - Additional CSS classes
 * @param onSelect - Callback function when access type is selected
 * @param isSelected - Whether this option is currently selected
 * @param ariaLabel - The aria-label text for accessibility
 * @returns TSX.Element - Rendered project access component
 */
const ProjectAccess: React.FC<ProjectAccessProps> = ({
  type,
  title,
  description,
  icon,
  className = "",
  onSelect,
  isSelected = false,
  ariaLabel,
}) => {
  return (
    <Card
      isSelected={isSelected}
      className={`inline-flex flex-col items-start justify-start ${className}`}
      onClick={() => {
        if (onSelect) {
          onSelect(type);
        }
      }}
      onKeyDown={(e) => {
        if (!onSelect) return;
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onSelect(type);
        } else if (e.key === "ArrowDown" || e.key === "ArrowRight") {
          e.preventDefault();
          // Move focus to next ProjectAccess in group
          const next = e.currentTarget.nextElementSibling as HTMLElement | null;
          next?.focus();
        } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
          e.preventDefault();
          // Move focus to previous ProjectAccess in group
          const prev = e.currentTarget
            .previousElementSibling as HTMLElement | null;
          prev?.focus();
        }
      }}
      role={onSelect ? "radio" : undefined}
      tabIndex={onSelect ? 0 : undefined}
      aria-checked={onSelect ? isSelected : undefined}
      aria-label={onSelect ? ariaLabel : undefined}
      style={{ cursor: onSelect ? "pointer" : undefined }}
    >
      <div className="inline-flex w-full items-center justify-start gap-3">
        <RadioButton isSelected={isSelected} />
        <div className="inline-flex flex-1 flex-col items-start justify-start gap-2">
          <div className="inline-flex w-full items-center justify-start gap-2">
            {icon}
            <div className="justify-start text-base font-semibold text-[#52525B]">
              {title}
            </div>
          </div>
          <div className="w-full">
            <div className="text-secondary-text justify-start text-sm font-normal">
              {description}
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
};

export default ProjectAccess;
export type { ProjectAccessProps };
