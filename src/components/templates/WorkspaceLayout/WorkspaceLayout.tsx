import React from "react";

import { AppBar, AppBarProps } from "../../organisms/AppBar";
import { NavigationalPanel } from "../../organisms/NavigationalPanel";
import { NavigationalPanelProps } from "../../organisms/NavigationalPanel/NavigationalPanel";

export interface WorkspaceLayoutProps {
  children: React.ReactNode;
  navigationalPanel: NavigationalPanelProps;
  appBar: AppBarProps;
}

const WorkspaceLayout: React.FC<WorkspaceLayoutProps> = ({
  children,
  navigationalPanel,
  appBar,
}) => {
  return (
    <div className="flex h-screen w-screen flex-col">
      <AppBar {...appBar} />
      <div className="flex flex-1 flex-row">
        <div className="relative">
          <NavigationalPanel {...navigationalPanel} />
        </div>
        <div className="flex-1 overflow-auto">{children}</div>
      </div>
    </div>
  );
};

export default WorkspaceLayout;
