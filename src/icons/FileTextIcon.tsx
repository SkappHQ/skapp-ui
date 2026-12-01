import React, { ReactNode, SVGProps } from "react";

const FileTextIcon = (props: SVGProps<SVGSVGElement>): ReactNode => (
  <svg
    width="33"
    height="33"
    viewBox="0 0 33 33"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      d="M26.2739 13.9737V26.2738C26.2739 27.0778 25.9545 27.8489 25.386 28.4174C24.8175 28.986 24.0464 29.3054 23.2423 29.3054H9.09504C8.29102 29.3054 7.51993 28.986 6.9514 28.4174C6.38287 27.8489 6.06348 27.0778 6.06348 26.2738V6.06315C6.06348 5.25912 6.38287 4.48802 6.9514 3.91949C7.51993 3.35095 8.29102 3.03156 9.09504 3.03156H15.3319C15.8677 3.03164 16.3815 3.2445 16.7605 3.62335L25.6821 12.5451C26.061 12.924 26.2738 13.4379 26.2739 13.9737Z"
      stroke="currentColor"
      strokeWidth="2.02105"
      strokeLinejoin="round"
    />
    <path
      d="M16.168 3.53668V11.1157C16.168 11.6517 16.3809 12.1658 16.7599 12.5448C17.1389 12.9238 17.653 13.1367 18.189 13.1367H25.7679"
      stroke="currentColor"
      strokeWidth="2.02105"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M11.1162 18.1893H21.2214"
      stroke="currentColor"
      strokeWidth="2.02105"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M11.1162 23.2422H21.2214"
      stroke="currentColor"
      strokeWidth="2.02105"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default FileTextIcon;
