import React from "react";

export interface TextWithIconProps {
  projectName: string;
  icon: React.ReactNode;
  ariaLabel?: string;
}

function TextWithIcon({
  projectName,
  icon,
  ariaLabel = `${projectName}`,
}: TextWithIconProps) {
  return (
    <div
      className="flex items-center justify-center gap-3 py-2"
      tabIndex={0}
      aria-label={ariaLabel}
    >
      <div
        className="relative flex size-8 items-center justify-center overflow-hidden rounded-[3px]"
        aria-hidden="true"
      >
        {icon}
      </div>
      <div className="subtitle1 leading-none text-black truncate flex-1 py-1">
        {projectName}
      </div>
    </div>
  );
}

export default TextWithIcon;
