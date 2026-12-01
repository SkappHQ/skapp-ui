import React, { JSX, SVGProps } from "react";

const CollapseIcon = ({
  width = 24,
  height = 24,
  ...props
}: SVGProps<SVGSVGElement>): JSX.Element => (
  <svg
    width={width}
    height={height}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M15.5295 9.531H17.697V11.031L12.969 11.031V6.303L14.469 6.303V8.4705L18.438 4.5L19.5 5.562L15.5295 9.531ZM9.531 15.5295L5.562 19.5L4.5 18.438L8.4705 14.469H6.303L6.303 12.969H11.031L11.031 17.697H9.531V15.5295Z"
      fill={props.fill || "currentColor"}
    />
  </svg>
);

export default CollapseIcon;
