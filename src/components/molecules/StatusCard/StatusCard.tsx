import React from "react";
import { IconButton, IconButtonProps } from "../../atoms";

interface StatusCardProps {
  id: string;
  color: {
    code: string;
    label: string;
  };
  title: string;
  description: string;
  className?: {
    title?: string;
    description?: string;
  };
  iconButtons?: {
    edit?: IconButtonProps;
    delete?: IconButtonProps;
  };
}

const StatusCard: React.FC<StatusCardProps> = ({
  id,
  color,
  title,
  description,
  className = {
    title: "w-[200px] flex-shrink-0",
    description: "w-full md:!w-4/5",
  },
  iconButtons,
}) => {
  return (
    <div
      id={id}
      className="flex min-h-[60px] w-full flex-col items-center gap-3 rounded-[8px] border border-solid border-gray-100 px-[16px] py-[12px] md:!w-[740px] md:!flex-row md:!gap-[32px]"
      role="article"
      aria-label={`Status: ${title} - ${description}, color: ${color.label}`}
    >
      <div className="flex w-full flex-col items-center gap-3 md:!flex-row md:!gap-[32px]">
        {/* Title */}
        <div
          className={`flex h-max flex-row items-center justify-start gap-[12px] ${className.title}`}
        >
          {/* Status indicator */}
          <div
            className="h-3 w-3 flex-shrink-0 rounded-full"
            style={{
              backgroundColor: color.code,
            }}
            role="img"
            aria-label={`Status indicator: ${color.label}`}
          ></div>
          {/* Title text */}
          <div
            className="body1 min-w-0 flex-1 overflow-hidden text-ellipsis md:!whitespace-nowrap"
            style={{
              display: "-webkit-box",
              WebkitLineClamp: 1,
              WebkitBoxOrient: "vertical",
            }}
            title={title}
          >
            {title}
          </div>
        </div>

        {/* Description */}
        <div
          className={`body1 flex overflow-hidden text-sm text-ellipsis text-gray-600 ${className.description}`}
          style={{
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
          }}
          title={description}
        >
          {description}
        </div>
        <div
          className="flex h-full w-full flex-row items-center justify-end gap-1 md:!w-[132px]"
          role="group"
          aria-label={`${title} status actions`}
        >
          {iconButtons?.edit && <IconButton {...iconButtons.edit} />}
          {iconButtons?.delete && <IconButton {...iconButtons.delete} />}
        </div>
      </div>

      {/* Actions */}
    </div>
  );
};

export default StatusCard;
export type { StatusCardProps };
