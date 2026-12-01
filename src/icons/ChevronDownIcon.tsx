import * as React from "react";

const ChevronDownIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => {
  return (
    <svg
      width="12"
      height="8"
      viewBox="0 0 12 8"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path
        d="M10.9 1.20039C10.5 0.800391 9.90005 0.800391 9.50005 1.20039L6.00005 4.70039L2.50005 1.20039C2.10005 0.800391 1.50005 0.800391 1.10005 1.20039C0.700049 1.60039 0.700049 2.20039 1.10005 2.60039L5.30005 6.80039C5.50005 7.00039 5.70005 7.10039 6.00005 7.10039C6.30005 7.10039 6.50005 7.00039 6.70005 6.80039L10.9 2.60039C11.3 2.20039 11.3 1.60039 10.9 1.20039Z"
        fill="currentColor"
      />
    </svg>
  );
};

export default ChevronDownIcon;
