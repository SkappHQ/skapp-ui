import React from "react";
import Spinner from "../../../atoms/Spinner/Spinner";

interface LoadingIndicatorProps {
  loadingMessage: string;
  isMobile?: boolean;
  colSpan?: number;
}

const LoadingIndicator: React.FC<LoadingIndicatorProps> = ({
  loadingMessage,
  isMobile = false,
  colSpan,
}) => {
  return (
    <>
      {isMobile ? (
        <div
          className="px-4 py-8 text-center"
          role="status"
          aria-live="polite"
          aria-label={loadingMessage}
        >
          <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-center space-x-3">
              <Spinner size={20} />
              <p className="text-sm font-medium text-gray-600">
                {loadingMessage}
              </p>
            </div>
          </div>
        </div>
      ) : (
        <tr>
          <td
            colSpan={colSpan || 1}
            className="px-4 py-8 text-center"
            role="status"
            aria-live="polite"
            aria-label={loadingMessage}
          >
            <div className="flex items-center justify-center space-x-3">
              <Spinner size={20} />
              <p className="text-base font-normal text-gray-500">
                {loadingMessage}
              </p>
            </div>
          </td>
        </tr>
      )}
    </>
  );
};

export default LoadingIndicator;
