import React from "react";
import ChevronRight from "../../../icons/ChevronRight";
import CheckCircleIcon from "../../../icons/CheckCircleIcon";

export type SetupStepStatus = "completed" | "active" | "pending";

export interface SetupStep {
  id: string;
  title: string;
  description: string;
  status: SetupStepStatus;
  onClick?: () => void;
  ariaLabel?: string;
}

export interface SetupChecklistProps {
  steps: SetupStep[];
  className?: string;
  ariaLabel?: string;
  onFocusedStepChange?: (step: SetupStep) => void;
}

const SetupChecklist: React.FC<SetupChecklistProps> = ({
  steps,
  className = "",
  ariaLabel,
  onFocusedStepChange,
}) => {
  const renderIndicator = (status: SetupStepStatus) => {
    switch (status) {
      case "completed":
        return <CheckCircleIcon aria-hidden="true" className="flex-shrink-0" />;
      case "active":
      case "pending":
        return (
          <div
            className="border-secondary-icon h-5 w-5 flex-shrink-0 rounded-full border-2"
            aria-hidden="true"
          />
        );
    }
  };

  return (
    <ul
      className={`m-0 flex w-full list-none flex-col gap-3 p-0 ${className}`}
      aria-label={ariaLabel}
    >
      {steps.map((step) => {
        const isHighlighted =
          step.status === "active" || step.status === "completed";

        return (
          <li key={step.id}>
            <button
              type="button"
              onClick={step.onClick}
              onFocus={() => onFocusedStepChange?.(step)}
              aria-label={step.ariaLabel}
              className={`focus:ring-primary-accent flex w-full cursor-pointer items-center gap-4 rounded-xl border px-6 py-3 text-left transition-colors focus:ring-1 focus:outline-none focus:ring-inset disabled:cursor-default ${
                isHighlighted
                  ? "border-primary-accent bg-primary-background"
                  : "border-secondary-accent bg-secondary-background hover:border-secondary-accent hover:bg-tertiary-background"
              }`}
            >
              {renderIndicator(step.status)}

              <div className="flex flex-1 flex-col gap-0.5 overflow-hidden">
                <span
                  className="subtitle3 text-secondary-text truncate"
                  title={step.title}
                >
                  {step.title}
                </span>
                <span
                  className="body3 text-secondary-text truncate"
                  title={step.description}
                >
                  {step.description}
                </span>
              </div>

              <span aria-hidden="true">
                <ChevronRight fill="var(--color-secondary-icon)" />
              </span>
            </button>
          </li>
        );
      })}
    </ul>
  );
};

export default SetupChecklist;
