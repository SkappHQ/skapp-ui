import React from "react";

// Reusable skeleton component with animation
const SkeletonBar = ({
  width,
  height = "h-6",
  className = "",
}: {
  width: string;
  height?: string;
  className?: string;
}) => (
  <div
    className={`${width} ${height} animate-pulse rounded-sm bg-neutral-200 ${className}`}
  />
);

const SkeletonAvatar = ({ size = "size-8" }: { size?: string }) => (
  <div className={`${size} animate-pulse rounded-md bg-neutral-200`} />
);

interface ProjectTableSkeletonLoaderProps {
  rowCount?: number;
}

const ProjectTableSkeletonLoader = ({
  rowCount = 6,
}: ProjectTableSkeletonLoaderProps) => {
  // Generate skeleton rows
  const renderSkeletonRow = (index: number) => (
    <tr
      key={index}
      className="focus:ring-primary-accent rounded bg-neutral-50 transition-colors hover:bg-gray-100 focus:bg-blue-50 focus:ring-2 focus:outline-none"
    >
      {/* Project name column */}
      <td className="w-60 px-4 py-2">
        <div className="flex gap-3 py-2">
          <SkeletonAvatar />
          <div className="flex flex-col gap-1">
            <SkeletonBar width="w-28" />
          </div>
        </div>
      </td>

      {/* Access column */}
      <td className="w-36 px-4 py-2">
        <SkeletonBar width="w-12" />
      </td>

      {/* Key column */}
      <td className="w-24 px-4 py-2">
        <SkeletonBar width="w-6" />
      </td>

      {/* Members column */}
      <td className="w-44 px-4 py-2">
        <div className="inline-flex flex-col items-start justify-center gap-1">
          <div className="flex animate-pulse items-center gap-2 rounded-full bg-neutral-200 py-0.5 pr-4 pl-0.5">
            <div className="size-9 animate-pulse rounded-full bg-neutral-200" />
            <SkeletonBar width="w-16" className="rounded-full" />
          </div>
        </div>
      </td>

      {/* Last update column */}
      <td className="w-44 px-4 py-2">
        <SkeletonBar width="w-28" />
      </td>

      {/* Actions column */}
      <td className="w-12 px-4 py-2">
        <SkeletonBar width="w-4" />
      </td>
    </tr>
  );

  return (
    <table
      className="w-full table-fixed"
      style={{ borderSpacing: "0 2px", borderCollapse: "separate" }}
    >
      {/* Header */}
      <thead className="sticky top-0 z-10 bg-gray-100">
        <tr className="w-full">
          <th className="w-60 px-4 py-3 text-left">
            <SkeletonBar width="w-8" />
          </th>
          <th className="w-36 px-4 py-3 text-left">
            <SkeletonBar width="w-12" />
          </th>
          <th className="w-24 px-4 py-3 text-left">
            <SkeletonBar width="w-6" />
          </th>
          <th className="w-44 px-4 py-3 text-left">
            <SkeletonBar width="w-16" />
          </th>
          <th className="w-44 px-4 py-3 text-left">
            <SkeletonBar width="w-24" />
          </th>
          <th className="w-12 px-4 py-3 text-left">
            {/* Empty for actions */}
          </th>
        </tr>
      </thead>

      {/* Skeleton rows */}
      <tbody>
        {Array.from({ length: rowCount }, (_, index) =>
          renderSkeletonRow(index),
        )}
      </tbody>
    </table>
  );
};

export default ProjectTableSkeletonLoader;
