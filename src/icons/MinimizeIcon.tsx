import React from "react";

interface MinimizeIconProps extends React.SVGProps<SVGSVGElement> {
  className?: string;
}

const MinimizeIcon: React.FC<MinimizeIconProps> = ({ className, ..._props }) => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    <g clipPath="url(#clip0_893_76904)">
      <path d="M4 12.6667H12V14.0001H4V12.6667Z" fill="black" />
    </g>
    <defs>
      <clipPath id="clip0_893_76904">
        <rect width="16" height="16" fill="white" />
      </clipPath>
    </defs>
  </svg>
);

export default MinimizeIcon;