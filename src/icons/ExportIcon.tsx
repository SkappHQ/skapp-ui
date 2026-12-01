import React from "react";

interface ExportIconProps {
  className?: string;
  color?: string;
}

const ExportIcon: React.FC<ExportIconProps> = ({
  className,
  color = "black",
}) => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    <g clipPath="url(#clip0_10119_26709)">
      <path
        d="M7.33301 4.66667L6.39967 5.6L8.13301 7.33333H1.33301V8.66667H8.13301L6.39967 10.4L7.33301 11.3333L10.6663 8L7.33301 4.66667ZM13.333 12.6667H7.99967V14H13.333C14.0663 14 14.6663 13.4 14.6663 12.6667V3.33333C14.6663 2.6 14.0663 2 13.333 2H7.99967V3.33333H13.333V12.6667Z"
        fill={color}
      />
    </g>
    <defs>
      <clipPath id="clip0_10119_26709)">
        <rect width="16" height="16" fill="white" />
      </clipPath>
    </defs>
  </svg>
);

export default ExportIcon;
