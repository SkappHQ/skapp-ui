import React from "react";
import { InfoIcon, RedWarningIcon, YellowWarningIcon } from "../../../icons";

interface InfoTipBannerProps {
  status: "error" | "warning" | "info";
  description?: string;
}

const colorMapping = {
  error: "bg-semantic-red-background",
  warning: "bg-yellow-100",
  info: "bg-primary-background",
};


const roleMapping = {
  error: "alert",
  warning: "status",
  info: "note",
} as const;

const InfoTipBanner: React.FC<InfoTipBannerProps> = ({
  status,
  description,
}) => {
  const icon = React.useMemo(() => {
    switch (status) {
      case "error":
        return <RedWarningIcon />; // Error icon
      case "warning":
        return <YellowWarningIcon />; // Warning icon
      case "info":
        return (
          <InfoIcon width={16} height={16} className="text-primary-text" />
        ); // Info icon
      default:
        return null;
    }
  }, [status]);

  const role = roleMapping[status];

  return (
    <div
      role={role}
      className={`flex min-h-[60px] w-full flex-row items-center gap-[12px] rounded-[8px] px-[16px] py-[12px] md:!min-w-[513px] ${colorMapping[status]}`}
    >
      <div className="w-max">{icon}</div>
      <div className="text-[14px] text-black">{description}</div>
    </div>
  );
};

export default InfoTipBanner;
export type { InfoTipBannerProps };
