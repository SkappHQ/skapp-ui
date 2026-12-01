import React from "react";

const LinkIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      d="M6.6667 8.6667a3.3333 3.3333 0 0 0 5.6666 0l2-2a3.3333 3.3333 0 1 0-4.714-4.714l-1.1466 1.1466"
      stroke="currentColor"
      strokeWidth="1.3333"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M9.3333 7.3333a3.3333 3.3333 0 0 0-5.6666 0l-2 2a3.3333 3.3333 0 1 0 4.714 4.714l1.1466-1.1466"
      stroke="currentColor"
      strokeWidth="1.3333"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default LinkIcon;
