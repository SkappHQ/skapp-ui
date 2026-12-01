import React from "react";
import { NodeViewWrapper, ReactNodeViewProps } from "@tiptap/react";

const FileAttachmentComponent: React.FC<ReactNodeViewProps> = ({ node }) => {
  const { src, fileName, fileSize, fileExtension } = node.attrs;

  return (
    <NodeViewWrapper className="react-component">
      <div className="my-2 flex max-w-sm items-center gap-3 rounded-lg border border-gray-200 bg-gray-50 p-3 font-[var(--app-font))]">
        <div className="text-transform-uppercase min-w-[40px] rounded bg-blue-500 px-2 py-2 text-center text-xs font-bold text-white">
          {fileExtension || "FILE"}
        </div>
        <div className="min-w-0 flex-1">
          <div className="overflow-hidden text-sm font-medium text-ellipsis whitespace-nowrap text-gray-900">
            <a
              href={src}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 no-underline hover:text-blue-800"
            >
              {fileName}
            </a>
          </div>
          <div className="mt-1 text-xs text-gray-500">{fileSize}</div>
        </div>
      </div>
    </NodeViewWrapper>
  );
};

export default FileAttachmentComponent;
