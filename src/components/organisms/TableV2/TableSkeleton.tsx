import React, { FC } from "react";

interface Props {
  rows?: number;
}

const TableSkeleton: FC<Props> = ({ rows = 4 }) => {
  return (
    <div className="w-full p-2">
      {Array.from({ length: rows }).map((_, index) => (
        <div
          key={index}
          className="my-2 h-14 w-full animate-pulse rounded-lg bg-gray-100"
        />
      ))}
    </div>
  );
};

export default TableSkeleton;
