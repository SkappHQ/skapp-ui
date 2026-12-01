import React, { JSX, SVGProps } from "react";

const MarkAttendanceIcon = ({
  width = 32,
  height = 32,
  fill = "currentColor",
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
    <path
      d="M14.6667 16C17.6133 16 20 13.6133 20 10.6667C20 7.72 17.6133 5.33334 14.6667 5.33334C11.72 5.33334 9.33333 7.72 9.33333 10.6667C9.33333 13.6133 11.72 16 14.6667 16ZM14.6667 8C16.1333 8 17.3333 9.2 17.3333 10.6667C17.3333 12.1333 16.1333 13.3333 14.6667 13.3333C13.2 13.3333 12 12.1333 12 10.6667C12 9.2 13.2 8 14.6667 8ZM6.66667 24C6.93333 23.16 10.0933 21.76 13.28 21.4133L16 18.7467C15.48 18.6933 15.0933 18.6667 14.6667 18.6667C11.1067 18.6667 4 20.4533 4 24V26.6667H16L13.3333 24H6.66667ZM27.4667 16.6667L20.6267 23.56L17.8667 20.7867L16 22.6667L20.6267 27.3333L29.3333 18.5467L27.4667 16.6667Z"
      fill={fill}
    />
  </svg>
);

export default MarkAttendanceIcon;
