import React, { ReactNode, SVGProps } from "react";

const FolderIcon = (props: SVGProps<SVGSVGElement>): ReactNode => (
  <svg
    width="32"
    height="32"
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      d="M29.3332 25.3333C29.3332 26.0406 29.0522 26.7189 28.5521 27.219C28.052 27.719 27.3737 28 26.6665 28H5.33317C4.62593 28 3.94765 27.719 3.44755 27.219C2.94746 26.7189 2.6665 26.0406 2.6665 25.3333V6.66667C2.6665 5.95942 2.94746 5.28115 3.44755 4.78105C3.94765 4.28095 4.62593 4 5.33317 4H11.9998L14.6665 8H26.6665C27.3737 8 28.052 8.28095 28.5521 8.78105C29.0522 9.28115 29.3332 9.95942 29.3332 10.6667V25.3333Z"
      stroke="currentColor"
      strokeWidth="2.66667"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default FolderIcon;
