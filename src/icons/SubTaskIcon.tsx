import React from "react";

interface SubTaskIconProps {
  stroke?: string;
}

const SubTaskIcon: React.FC<SubTaskIconProps> = ({ stroke = "none" }) => (
  <svg
    width={15}
    height={15}
    viewBox="0 0 15 15"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M4.20078 3.9V5.7H12.6008V2.1H4.20078V3.9ZM4.20078 3.9H1.80078V10.5H4.20078M4.20078 10.5V12.3H12.6008V8.7H4.20078V10.5Z"
      stroke={stroke}
      strokeWidth="1.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M4.20078 3.9H1.80078V10.5H4.20078M4.20078 8.7H12.6008V12.3H4.20078V8.7ZM4.20078 2.1H12.6008V5.7H4.20078V2.1Z"
      stroke={stroke}
      strokeWidth="1.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default SubTaskIcon;
