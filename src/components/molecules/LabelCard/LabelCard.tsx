import React from "react";
import { IconButton, IconButtonProps } from "../../atoms";

export interface LabelCardProps {
  id: string;
  label: React.ReactNode;
  iconButtons?: {
    edit?: IconButtonProps;
    delete?: IconButtonProps;
  };
  actions?: React.ReactNode;
  ariaLabel?: string;
  titleClassName?: string;
}

const LabelCard: React.FC<LabelCardProps> = ({
  id,
  label,
  iconButtons,
  actions,
  ariaLabel,
  titleClassName,
}) => {
  return (
    <div
      className="flex min-h-[60px] w-full flex-col items-start gap-3 rounded-[8px] border border-solid border-gray-100 bg-white px-[16px] py-[12px] md:max-w-[740px] md:flex-row md:items-center md:gap-[32px]"
      tabIndex={0}
      aria-label={ariaLabel}
    >
      <div className="flex w-full min-w-0 flex-col items-start gap-3 md:flex-row md:items-center md:gap-[32px]">
        <div
          id={id}
          role="article"
          aria-label={`${label}`}
          className={`flex h-max min-w-0 flex-1 flex-row items-center justify-start gap-[12px] ${titleClassName || ""}`}
        >
          <div className="max-w-full min-w-0 overflow-hidden">{label}</div>
        </div>
      </div>
      <div
        className="flex h-full w-full flex-shrink-0 flex-row items-center justify-end gap-1 md:w-[132px]"
        role="group"
      >
        {actions ? (
          actions
        ) : (
          <>
            {iconButtons?.edit && <IconButton {...iconButtons.edit} />}
            {iconButtons?.delete && <IconButton {...iconButtons.delete} />}
          </>
        )}
      </div>
    </div>
  );
};

export default LabelCard;
