import React, { SVGProps } from "react";

const RefreshIcon: React.FC<SVGProps<SVGSVGElement>> = ({
  stroke = "#2A61A0",
  width = 64,
  height = 64,
  ...props
}) => (
  <svg
    width={width}
    height={height}
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <g clipPath="url(#clip0_320_1105)">
      <path
        d="M61.3333 10.6667V26.6667H45.3333"
        stroke={stroke}
        strokeWidth="5.33333"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M2.66666 53.3333V37.3333H18.6667"
        stroke={stroke}
        strokeWidth="5.33333"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M9.36 24C10.7124 20.1781 13.011 16.7611 16.0412 14.0678C19.0715 11.3745 22.7346 9.49275 26.6888 8.59806C30.643 7.70338 34.7593 7.82495 38.6538 8.95144C42.5483 10.0779 46.094 12.1726 48.96 15.04L61.3333 26.6667M2.66666 37.3334L15.04 48.96C17.906 51.8275 21.4517 53.9222 25.3462 55.0486C29.2407 56.1751 33.357 56.2967 37.3112 55.402C41.2654 54.5073 44.9285 52.6255 47.9588 49.9323C50.989 47.239 53.2876 43.8219 54.64 40"
        stroke={stroke}
        strokeWidth="5.33333"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
    <defs>
      <clipPath id="clip0_320_1105">
        <rect width="64" height="64" fill="white" />
      </clipPath>
    </defs>
  </svg>
);

export default RefreshIcon;
