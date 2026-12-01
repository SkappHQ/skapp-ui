import React, { JSX, SVGProps } from "react";

const LeaveBalanceIcon = ({
  width = 24,
  height = 24,
  stroke = "currentColor",
  ...props
}: SVGProps<SVGSVGElement>): JSX.Element => (
  <svg
    width={width}
    height={height}
    viewBox="0 0 32 32"
    fill="none"
    stroke={stroke}
    strokeWidth="2.25"
    strokeLinecap="round"
    strokeLinejoin="round"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    {...props}
  >
    <path d="M7.02103 5.52532H25.021C26.6779 5.52532 28.021 6.86847 28.021 8.52532V26.5253C28.021 28.1822 26.6779 29.5253 25.021 29.5253H7.02103C5.36417 29.5253 4.02103 28.1822 4.02103 26.5253V8.52532C4.02103 6.86847 5.36417 5.52532 7.02103 5.52532Z" />
    <path d="M10.021 2.52532V8.52532M22.021 2.52532V8.52532M4.02103 13.0253H28.021M11.521 21.2753L14.521 24.2753L20.521 18.2753" />
  </svg>
);

export default LeaveBalanceIcon;
