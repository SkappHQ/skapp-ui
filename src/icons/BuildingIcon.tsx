import React, { ReactNode, SVGProps } from "react";

const BuildingIcon = ({
  stroke = "currentColor",
  width = 20,
  height = 20,
  ...props
}: SVGProps<SVGSVGElement>): ReactNode => (
  <svg
    {...props}
    width={width}
    height={height}
    viewBox="0 0 20 20"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <g
      stroke={stroke}
      strokeWidth="1.66667"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M2.5 17.5H17.5" />
      <path d="M4.16667 17.5V4.16667C4.16667 3.72464 4.34226 3.30072 4.65482 2.98816C4.96738 2.6756 5.39131 2.5 5.83333 2.5H14.1667C14.6087 2.5 15.0326 2.6756 15.3452 2.98816C15.6577 3.30072 15.8333 3.72464 15.8333 4.16667V17.5" />
      <path d="M7.5 17.5V13.3333H12.5V17.5" />
      <path d="M7.5 6.66667H9.16667" />
      <path d="M10.8333 6.66667H12.5" />
      <path d="M7.5 10H9.16667" />
      <path d="M10.8333 10H12.5" />
    </g>
  </svg>
);

export default BuildingIcon;
