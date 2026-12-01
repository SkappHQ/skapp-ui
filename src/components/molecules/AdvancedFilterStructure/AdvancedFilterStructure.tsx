import React, { JSX, ReactNode } from "react";
import Button, { ButtonProps } from "../../atoms/ButtonV2/Button";

export interface AdvancedFilterStructureProps {
  title: string;
  leftColumn: ReactNode;
  centerColumn: ReactNode;
  rightColumn: ReactNode;
  resetButtonProps: ButtonProps;
  applyButtonProps: ButtonProps;
}

const AdvancedFilterStructure = ({
  title,
  leftColumn,
  centerColumn,
  rightColumn,
  resetButtonProps,
  applyButtonProps,
}: AdvancedFilterStructureProps): JSX.Element => {
  return (
    <div className="flex max-h-[500px] min-h-0 max-w-full flex-1 flex-col rounded-2xl bg-white shadow-lg">
      <div className="border-b-secondary-accent flex-shrink-0 border-b px-5 py-4">
        <h1 className="h2">{title}</h1>
      </div>
      <div className="flex min-h-0 flex-1 flex-col overflow-x-auto">
        <div className="flex min-h-0 min-w-[832px] flex-1 flex-row">
          <div className="border-r-secondary-accent w-[205px] flex-shrink-0 overflow-y-auto border-r">
            {leftColumn}
          </div>
          <div className="border-r-secondary-accent w-[356px] flex-shrink-0 overflow-y-auto border-r px-5 py-4">
            {centerColumn}
          </div>
          <div className="w-[271px] flex-shrink-0 overflow-y-auto py-4">
            {rightColumn}
          </div>
        </div>
      </div>
      <div className="border-t-secondary-accent flex flex-shrink-0 flex-row items-center justify-end gap-4 border-t px-5 py-4">
        <Button variant="tertiary" size="md" {...resetButtonProps} />
        <Button size="md" {...applyButtonProps} />
      </div>
    </div>
  );
};

export default AdvancedFilterStructure;
