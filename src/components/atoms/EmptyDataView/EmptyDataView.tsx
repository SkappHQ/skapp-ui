import React from "react";
import { SearchIcon, PlusIcon } from "../../../icons";
import { ButtonV2, ButtonV2Props } from "../ButtonV2";

export interface EmptyDataViewProps {
  icon?: React.ReactNode;
  title: string;
  description: string;
  className?: {
    wrapper?: string;
    title?: string;
    description?: string;
  };
  button?: ButtonV2Props;
  secondaryButton?: ButtonV2Props;
}

const EmptyDataView = ({
  icon = <SearchIcon />,
  title,
  description,
  className,
  button,
  secondaryButton,
}: EmptyDataViewProps) => {
  const titleId = React.useId();
  const descriptionId = React.useId();

  return (
    <div
      role="region"
      aria-labelledby={titleId}
      aria-describedby={descriptionId}
      className={`flex h-[372px] w-full flex-col items-center justify-center gap-3 p-6 ${className?.wrapper}`}
    >
      <div aria-hidden="true">{icon}</div>
      <h2 className={`h3 text-center ${className?.title}`} id={titleId}>
        {title}
      </h2>
      <p
        className={`body2 text-center ${className?.description}`}
        id={descriptionId}
      >
        {description}
      </p>
      {(button || secondaryButton) && (
        <div className="flex w-full flex-row flex-wrap items-center justify-center gap-3">
          {secondaryButton && <ButtonV2 type="button" {...secondaryButton} />}
          {button && (
            <ButtonV2
              type="button"
              icon={button.icon ?? <PlusIcon />}
              {...button}
            />
          )}
        </div>
      )}
    </div>
  );
};

export default EmptyDataView;
