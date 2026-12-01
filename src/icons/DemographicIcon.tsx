import React, { JSX, SVGProps } from "react";

const DemographicIcon = ({
  width = 32,
  height = 32,
  ...props
}: SVGProps<SVGSVGElement>): JSX.Element => (
  <svg
    width={width}
    height={height}
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <g clipPath="url(#clip0_869_56059)">
      <path
        d="M17.1667 7.92666C20.7367 8.44 23.56 11.2633 24.0733 14.8333H27.6083C27.06 9.32666 22.6733 4.94 17.1667 4.39166V7.92666ZM24.0733 17.1667C23.56 20.7367 20.7367 23.56 17.1667 24.0733V27.6083C22.6733 27.06 27.06 22.6733 27.6083 17.1667H24.0733ZM14.8333 24.0733C10.8783 23.5017 7.83334 20.1067 7.83334 16C7.83334 11.8933 10.8783 8.49833 14.8333 7.92666V4.39166C8.94168 4.975 4.33334 9.945 4.33334 16C4.33334 22.055 8.94168 27.025 14.8333 27.6083V24.0733Z"
        fill={props.fill || "#71717A"}
      />
    </g>
    <defs>
      <clipPath id="clip0_869_56059">
        <rect width="28" height="28" fill="white" transform="translate(2 2)" />
      </clipPath>
    </defs>
  </svg>
);

export default DemographicIcon;
