import React, { ReactElement } from "react";

interface IconProps extends React.SVGProps<SVGSVGElement> {
  className?: string;
}

interface ActionButtonProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "className"> {
  icon?: ReactElement<IconProps>;
  className?: string;
}

const ActionButton: React.FC<ActionButtonProps> = ({
  icon,
  className = "",
  ...rest
}) => {
  return (
    <button
      className={`hover:border-secondary-accent focus:ring-primary-accent flex size-6 items-center justify-center rounded-sm border border-transparent hover:cursor-pointer focus:ring-2 focus:ring-offset-1 focus:outline-none ${className}`}
      type="button"
      {...rest}
    >
      {icon}
    </button>
  );
};

export default ActionButton;
export type { ActionButtonProps };
