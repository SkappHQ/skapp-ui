import React, { SVGProps } from "react";

const CheckTaskIcon: React.FC<SVGProps<SVGSVGElement>> = ({
  className = "",
  ...props
}) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    {...props}
  >
    <path
      d="M16.6667 9.5L10.7083 15.4583L8 12.75"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default CheckTaskIcon;
