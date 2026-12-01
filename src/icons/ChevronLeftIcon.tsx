import React, { SVGProps } from "react";

const ChevronLeftIcon: React.FC<SVGProps<SVGSVGElement>> = (props) => (
  <svg
    width="8"
    height="12"
    viewBox="0 0 8 12"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    {...props}
  >
    <path
      d="M8 1.41L3.42 6L8 10.59L6.59 12L0.59 6L6.59 0L8 1.41Z"
      fill={props.fill ?? "currentColor"}
    />
  </svg>
);

export default ChevronLeftIcon;
