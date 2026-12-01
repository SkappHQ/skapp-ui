import React from "react";

export interface SelectableListItemProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "ref"> {
  label: string;
  isSelected: boolean;
  ref?: React.Ref<HTMLButtonElement>;
}

const SelectableListItem: React.FC<SelectableListItemProps> = ({
  label,
  isSelected,
  ref,
  className,
  ...rest
}) => {
  return (
    <button
      ref={ref}
      type="button"
      className={`subtitle1 hover:bg-tertiary-background w-full cursor-pointer justify-start overflow-hidden rounded-lg px-4 py-2.5 text-left break-words whitespace-normal transition-colors focus:outline-1 focus:outline-offset-2 focus:outline-black ${
        isSelected ? "bg-primary-background text-primary-text" : "text-black"
      } ${className ?? ""}`.trim()}
      {...rest}
    >
      {label}
    </button>
  );
};

export default SelectableListItem;
