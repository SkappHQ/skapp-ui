import React from "react";

interface EastArrowIconProps extends React.SVGProps<SVGSVGElement> {
  className?: string;
  color?: string;
  width?: number | string;
  height?: number | string;
}

const EastArrowIcon: React.FC<EastArrowIconProps> = ({
  className,
  color = "#71717A",
  width = 14,
  height = 10,
  ...props
}) => (
  <svg
    width={width}
    height={height}
    viewBox="0 0 14 10"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    {...props}
  >
    <path
      d="M8.66667 0L7.72667 0.94L10.78 4H0V5.33333H10.78L7.72 8.39333L8.66667 9.33333L13.3333 4.66667L8.66667 0Z"
      fill={color}
    />
  </svg>
);

export default EastArrowIcon;
