import React from "react";

interface EditIconProps extends React.SVGProps<SVGSVGElement> {
  className?: string;
  color?: string;
}

const EditIcon: React.FC<EditIconProps> = ({
  className,
  color = "black",
  ...props
}) => {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 14 14"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      {...props}
    >
      <g clipPath="url(#clip0_7860_800)">
        <path
          d="M7.9777 5.50851L8.48881 6.01962L3.45547 11.053H2.94436V10.5418L7.9777 5.50851V5.50851ZM9.9777 2.16406C9.83881 2.16406 9.69436 2.21962 9.58881 2.32517L8.57214 3.34184L10.6555 5.42517L11.6721 4.40851C11.8888 4.19184 11.8888 3.84184 11.6721 3.62517L10.3721 2.32517C10.261 2.21406 10.1221 2.16406 9.9777 2.16406V2.16406ZM7.9777 3.93628L1.83325 10.0807V12.1641H3.91659L10.061 6.01962L7.9777 3.93628V3.93628Z"
          fill={color}
        />
      </g>
      <defs>
        <clipPath id="clip0_7860_800">
          <rect
            width="13.3333"
            height="13.3333"
            fill="white"
            transform="translate(0.166748 0.498047)"
          />
        </clipPath>
      </defs>
    </svg>
  );
};

export default EditIcon;
