import React, { FC, ReactElement, ReactNode, SVGProps } from "react";

import { ButtonV2 } from "../../atoms/ButtonV2";

export interface TableEmptyStateAction {
  label: string;
  onClick: () => void;
  icon?: ReactElement<SVGProps<SVGSVGElement>>;
  variant?: "primary" | "secondary" | "tertiary" | "error" | "line";
}

interface Props {
  icon?: ReactNode;
  title?: string;
  description?: string;
  actions?: TableEmptyStateAction[];
}

/**
 * Generic, dependency-free empty state used as the grid's fallback when there
 * are no rows.
 *
 * @param icon - Icon displayed above the title
 * @param title - Bold heading text
 * @param description - Supporting text shown below the title
 * @param actions - Buttons rendered below the description, in order
 */
const TableEmptyState: FC<Props> = ({ icon, title, description, actions }) => {
  return (
    <div className="flex w-full flex-col items-center justify-center gap-2 px-4 py-12 text-center">
      {icon}
      {title ? <p className="h3 mt-3">{title}</p> : null}
      {description ? <p className="body2">{description}</p> : null}
      {actions?.length ? (
        <div className="mt-6 flex items-center gap-4">
          {actions.map((action) => (
            <ButtonV2
              key={action.label}
              variant={action.variant ?? "tertiary"}
              icon={action.icon}
              onClick={action.onClick}
            >
              {action.label}
            </ButtonV2>
          ))}
        </div>
      ) : null}
    </div>
  );
};

export default TableEmptyState;
