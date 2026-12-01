import React, { JSX, SVGProps } from "react";

const DotIcon = ({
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
    <circle cx="12" cy="12" r="8" fill="currentColor" />
  </svg>
);

export default DotIcon;
