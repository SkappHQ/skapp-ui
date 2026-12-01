import React, { SVGProps } from "react";

const BoardIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <g transform="translate(2 3.0296)">
      <path
        d="M17 1H3C1.89543 1 1 1.79294 1 2.77108V15.1687C1 16.1468 1.89543 16.9398 3 16.9398H17C18.1046 16.9398 19 16.1468 19 15.1687V2.77108C19 1.79294 18.1046 1 17 1Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M6.00033 4.54249V10.7413M10.0003 4.54249V8.08466M14.0003 4.54249V12.5124"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
  </svg>
);

export default BoardIcon;
