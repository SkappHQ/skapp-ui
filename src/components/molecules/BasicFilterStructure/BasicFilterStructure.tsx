import React, { JSX, ReactNode } from "react";
import ButtonV2, { ButtonProps } from "../../atoms/ButtonV2/Button";

export interface BasicFilterStructureProps {
  title?: string;
  children: ReactNode;
  resetButtonProps: ButtonProps;
  applyButtonProps: ButtonProps;
}

const BasicFilterStructure = ({
  title,
  children,
  resetButtonProps,
  applyButtonProps,
}: BasicFilterStructureProps): JSX.Element => {
  return (
    <div className="flex max-h-[765px] min-h-0 max-w-[409px] flex-col rounded-2xl bg-white shadow-lg">
      {title && (
        <div className="px-5 pt-5 pb-4">
          <p className="h2">{title}</p>
        </div>
      )}
      <div
        className={`flex flex-col gap-5 overflow-y-auto px-5 pb-4 ${title ? "" : "pt-5"}`}
      >
        {children}
      </div>
      <div className="border-t-secondary-accent flex flex-row items-center justify-end gap-4 border-t px-5 pt-4 pb-5">
        <ButtonV2 variant="tertiary" size="md" {...resetButtonProps} />
        <ButtonV2 size="md" {...applyButtonProps} />
      </div>
    </div>
  );
};

export default BasicFilterStructure;
