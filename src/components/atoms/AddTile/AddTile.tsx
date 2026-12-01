import * as React from "react";
import OutlinedRoundedPlusIcon from "../../../icons/OutlinedRoundedPlusIcon";

interface AddTileProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "className"> {
  id: string;
  className?: string;
  error: boolean;
}

const AddTile: React.FC<AddTileProps> = ({
  id,
  className,
  error = false,
  ...rest
}) => {
  const colors = React.useMemo(() => {
    if (error) {
      return "bg-red-50 border-red-600 text-red-600";
    } else {
      return "hover:bg-gray-100 focus:bg-gray-100 border-gray-500 focus:border-gray-600 text-gray-500 focus:text-gray-600";
    }
  }, [error]);

  return (
    <button
      id={id}
      className={`flex h-18 w-18 cursor-pointer items-center justify-center rounded-md border-2 border-dashed transition-colors duration-200 ${colors} ${className}`}
      {...rest}
    >
      <OutlinedRoundedPlusIcon />
    </button>
  );
};

export default AddTile;
export type { AddTileProps };
