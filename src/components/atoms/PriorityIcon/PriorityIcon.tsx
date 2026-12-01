import React from "react";


export interface PriorityIconProps {
  className?: string;
  icon?: React.ReactNode;
  ariaLabel?: string;
  bgColor: string;
}

const PriorityIcon: React.FC<PriorityIconProps> = ({ className = "", icon, ariaLabel, bgColor }) => {
  return (
    <span
      className={`inline-flex items-center justify-center rounded-full w-6 h-6 p-0.5 ${bgColor} ${className}`}
      role="img"
      aria-label={ariaLabel}
    >
      {icon}
    </span>
  );
};

export default PriorityIcon;
