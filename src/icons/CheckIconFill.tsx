import React from "react";

interface CheckIconFillProps {
  width?: number | string;

  height?: number | string;

  fill?: string;

  className?: string;
}

const CheckIconFill: React.FC<CheckIconFillProps> = ({
  width,
  height,
  fill = "#62B774",
  className,
}: CheckIconFillProps) => {
  const computedWidth = width || 11;
  const computedHeight = height || 10;

  return (
    <svg
      width={computedWidth}
      height={computedHeight}
      viewBox="0 0 11 10"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path
        d="M5.5 0C2.74 0 0.5 2.24 0.5 5C0.5 7.76 2.74 10 5.5 10C8.26 10 10.5 7.76 10.5 5C10.5 2.24 8.26 0 5.5 0ZM4.145 7.145L2.35 5.35C2.30371 5.30371 2.26699 5.24875 2.24194 5.18827C2.21688 5.12779 2.20399 5.06297 2.20399 4.9975C2.20399 4.93203 2.21688 4.86721 2.24194 4.80673C2.26699 4.74625 2.30371 4.69129 2.35 4.645C2.39629 4.59871 2.45125 4.56199 2.51173 4.53694C2.57221 4.51188 2.63703 4.49899 2.7025 4.49899C2.76797 4.49899 2.83279 4.51188 2.89327 4.53694C2.95375 4.56199 3.00871 4.59871 3.055 4.645L4.5 6.085L7.94 2.645C8.03349 2.55151 8.16029 2.49899 8.2925 2.49899C8.42471 2.49899 8.55151 2.55151 8.645 2.645C8.73849 2.73849 8.79101 2.86529 8.79101 2.9975C8.79101 3.12971 8.73849 3.25651 8.645 3.35L4.85 7.145C4.80374 7.19135 4.7488 7.22813 4.68831 7.25322C4.62783 7.27831 4.56298 7.29122 4.4975 7.29122C4.43202 7.29122 4.36717 7.27831 4.30669 7.25322C4.2462 7.22813 4.19126 7.19135 4.145 7.145Z"
        fill={fill}
      />
    </svg>
  );
};

export default CheckIconFill;
