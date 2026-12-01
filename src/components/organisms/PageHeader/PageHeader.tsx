import React from "react";

export interface PageHeaderProps {
  left?: React.ReactNode;
  right?: React.ReactNode;
}

const PageHeader: React.FC<PageHeaderProps> = ({ left, right }) => {
  return (
    <header
      tabIndex={0}
      className="border-secondary-accent sticky top-0 z-50 flex h-[60px] w-full flex-row flex-nowrap items-center justify-between gap-4 border-b bg-white px-12"
    >
      <div className="flex w-full flex-row items-center justify-between">
        <div className="flex flex-row items-center">{left}</div>
        <div className="flex flex-row items-center">{right}</div>
      </div>
    </header>
  );
};

export default PageHeader;
