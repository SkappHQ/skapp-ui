import React, { ReactNode, SVGProps } from "react";

const ClipboardCheckIcon = ({
  fill = "var(--color-secondary-icon)",
  width = 20,
  height = 20,
  ...props
}: SVGProps<SVGSVGElement>): ReactNode => (
  <svg
    width={width}
    height={height}
    fill={fill}
    viewBox="0 0 9 10"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path d="M7.5 4L6.795 3.29L3.5 6.585L2.205 5.295L1.5 6L3.5 8L7.5 4ZM8 1H5.91C5.7 0.42 5.15 0 4.5 0C3.85 0 3.3 0.42 3.09 1H1C0.93 1 0.865 1.005 0.8 1.02C0.605 1.06 0.43 1.16 0.295 1.295C0.205 1.385 0.13 1.495 0.08 1.615C0.03 1.73 0 1.86 0 2V9C0 9.135 0.03 9.27 0.08 9.39C0.13 9.51 0.205 9.615 0.295 9.71C0.43 9.845 0.605 9.945 0.8 9.985C0.865 9.995 0.93 10 1 10H8C8.55 10 9 9.55 9 9V2C9 1.45 8.55 1 8 1ZM4.5 0.875C4.705 0.875 4.875 1.045 4.875 1.25C4.875 1.455 4.705 1.625 4.5 1.625C4.295 1.625 4.125 1.455 4.125 1.25C4.125 1.045 4.295 0.875 4.5 0.875ZM8 9H1V2H8V9Z" />
  </svg>
);

export default ClipboardCheckIcon;
