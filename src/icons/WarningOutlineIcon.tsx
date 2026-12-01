import React, { JSX, SVGProps } from "react";

const WarningOutlineIcon = ({
  width = 15,
  height = 13,
  fill = "currentColor",
  ...props
}: SVGProps<SVGSVGElement>): JSX.Element => (
  <svg
    width={width}
    height={height}
    viewBox="0 0 15 13"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    {...props}
  >
    <path
      d="M7.33333 2.66L12.3533 11.3333H2.31333L7.33333 2.66ZM7.33333 0L0 12.6667H14.6667L7.33333 0ZM8 9.33333H6.66667V10.6667H8V9.33333ZM8 5.33333H6.66667V8H8V5.33333Z"
      fill={fill}
    />
  </svg>
);

export default WarningOutlineIcon;
