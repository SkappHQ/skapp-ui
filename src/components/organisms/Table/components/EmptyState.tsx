import React from "react";
import { ButtonV2 } from "../../../atoms/ButtonV2";
import { PlusIcon } from "../../../../icons";
import { EmptyStateConfig } from "../types";

interface EmptyStateProps {
  emptyStateType?: "no-data" | "no-search-results";
  noDataState?: EmptyStateConfig;
  noSearchResultsState?: EmptyStateConfig;
}

const EmptyState: React.FC<EmptyStateProps> = ({
  emptyStateType = "no-data",
  noDataState,
  noSearchResultsState,
}) => {
  const getEmptyStateConfig = (): EmptyStateConfig | null => {
    // Use the specific state based on type
    switch (emptyStateType) {
      case "no-search-results":
        return noSearchResultsState || null;
      case "no-data":
        return noDataState || null;
      default:
        return noDataState || null;
    }
  };

  const currentEmptyState = getEmptyStateConfig();

  if (currentEmptyState) {
    return (
      <div className="flex flex-col items-center justify-center gap-6">
        <div className="flex flex-col items-center justify-start gap-3">
          {currentEmptyState.icon && (
            <div className="relative flex size-6 items-center justify-center overflow-hidden">
              {currentEmptyState.icon}
            </div>
          )}
          <div className="flex flex-col items-center justify-start gap-3">
            {currentEmptyState.title && (
              <div className="h3 justify-start text-black">
                {currentEmptyState.title}
              </div>
            )}
          </div>
          {currentEmptyState.description && (
            <div className="body2 justify-start text-center text-black">
              {currentEmptyState.description}
            </div>
          )}
        </div>
        {currentEmptyState.buttonText && currentEmptyState.onButtonClick && (
          <ButtonV2
            variant={currentEmptyState.buttonVariant ?? "primary"}
            icon={currentEmptyState.buttonIcon || <PlusIcon />}
            iconPosition="end"
            onClick={currentEmptyState.onButtonClick}
          >
            {currentEmptyState.buttonText}
          </ButtonV2>
        )}
      </div>
    );
  }

  return null;
};

export default EmptyState;
