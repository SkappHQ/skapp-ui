import React from "react";

const MediumPriorityIcon: React.FC<{ size?: number | string }> = ({
  size = 12,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 14 2"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M1.5 1H5"
      stroke="#B45309"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
    <path
      d="M9 1H12.5"
      stroke="#B45309"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
  </svg>
);

export default MediumPriorityIcon;
