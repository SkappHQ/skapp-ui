import React from "react";

interface TickIconProps extends React.SVGProps<SVGSVGElement> {
  className?: string;
  fill?: string;
  width?: string | number;
  height?: string | number;
}

const TickIcon: React.FC<TickIconProps> = ({
  className,
  fill = "currentColor",
  width = "21",
  height = "20",
  ...props
}) => (
  <svg
    width={width}
    height={height}
    viewBox="0 0 21 20"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    {...props}
  >
    <g clipPath="url(#clip0_2803_1300)">
      <path
        d="M8.00001 13.475L4.52501 9.99999L3.34167 11.175L8.00001 15.8333L18 5.83333L16.825 4.65833L8.00001 13.475Z"
        fill={fill}
      />
    </g>
    <defs>
      <clipPath id="clip0_2803_1300">
        <rect width="40" height="40" fill="white" transform="translate(0.5)" />
      </clipPath>
    </defs>
  </svg>
);

export default TickIcon;
