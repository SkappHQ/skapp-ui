import React, { SVGProps } from "react";

const FilterListIcon: React.FC<SVGProps<SVGSVGElement>> = (props) => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <g clipPath="url(#clip0_3632_382)">
      <path
        d="M7.06669 12.7998H9.73336V11.4665H7.06669V12.7998ZM2.40002 4.7998V6.13314H14.4V4.7998H2.40002ZM4.40002 9.46647H12.4V8.13314H4.40002V9.46647Z"
        fill={props.fill || "currentColor"}
      />
    </g>
    <defs>
      <clipPath id="clip0_3632_382">
        <rect width="16" height="16" fill="white" />
      </clipPath>
    </defs>
  </svg>
);

export default FilterListIcon;
