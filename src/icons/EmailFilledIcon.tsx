import React, { ReactNode, SVGProps } from "react";

const EmailFilledIcon = ({ ...props }: SVGProps<SVGSVGElement>): ReactNode => {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <rect width="20" height="20" rx="10" fill="#8E51FF" />
      <path d="M10 10.5L6 8V13H14V8L10 10.5Z" fill="white" fillOpacity="0.3" />
      <path
        d="M6 6.5H14C14.275 6.5 14.5 6.725 14.5 7V13C14.5 13.275 14.275 13.5 14 13.5H6C5.725 13.5 5.5 13.275 5.5 13V7C5.5 6.725 5.725 6.5 6 6.5Z"
        stroke="white"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M5.5 7.25L10 10L14.5 7.25"
        stroke="white"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export default EmailFilledIcon;
