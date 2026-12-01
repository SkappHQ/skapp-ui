import * as React from "react";

const DropdownArrowIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => {
  return (
    <svg
      width="8"
      height="4"
      viewBox="0 0 8 4"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path
        d="M0.666626 0.666504L3.99996 3.99984L7.33329 0.666504H0.666626Z"
        fill="currentColor"
      />
    </svg>
  );
};

export default DropdownArrowIcon;
