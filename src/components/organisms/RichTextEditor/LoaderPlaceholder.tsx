import { Node, mergeAttributes } from "@tiptap/core";
import {
  ReactNodeViewRenderer,
  NodeViewWrapper,
  ReactNodeViewProps,
} from "@tiptap/react";
import React from "react";
import Spinner from "../../atoms/Spinner/Spinner";

export const createUploadId = (): string =>
  `upload-${Date.now()}-${Math.random().toString(36).slice(2, 11)}`;

const LoaderPlaceholderComponent: React.FC<ReactNodeViewProps> = ({ node }) => {
  const { fileName, fileType, uploadIndex, totalUploads } = node.attrs;

  const getIcon = () => {
    switch (fileType) {
      case "image":
        return "🖼️";
      case "video":
        return "🎬";
      default:
        return "📄";
    }
  };

  const getTypeText = () => {
    switch (fileType) {
      case "image":
        return "Image";
      case "video":
        return "Video";
      default:
        return "File";
    }
  };

  const getProgressText = () => {
    if (totalUploads && totalUploads > 1) {
      return `Uploading ${getTypeText()} (${uploadIndex}/${totalUploads})...`;
    }
    return `Uploading ${getTypeText()}...`;
  };

  return (
    <NodeViewWrapper className="react-component">
      <div className="loader-placeholder my-2 flex items-center justify-center rounded-lg border-2 border-dashed border-gray-300 bg-gray-50 p-4">
        <div className="flex items-center gap-3 text-gray-600">
          <Spinner />
          <span className="text-lg">{getIcon()}</span>
          <div className="flex flex-col">
            <span className="text-sm font-medium">{getProgressText()}</span>
            <span className="text-xs text-gray-500">{fileName}</span>
          </div>
        </div>
      </div>
    </NodeViewWrapper>
  );
};

declare module "@tiptap/core" {
  interface Commands<ReturnType> {
    loaderPlaceholder: {
      setLoaderPlaceholder: (options: {
        uploadId?: string;
        fileName: string;
        fileType: "image" | "video" | "file";
        uploadIndex?: number;
        totalUploads?: number;
      }) => ReturnType;
    };
  }
}

const LoaderPlaceholder = Node.create({
  name: "loaderPlaceholder",

  group: "block",

  atom: true,

  addAttributes() {
    return {
      uploadId: {
        default: null,
        parseHTML: (element) => element.getAttribute("data-upload-id"),
        renderHTML: (attributes) => ({
          "data-upload-id": attributes.uploadId,
        }),
      },
      fileName: {
        default: "",
      },
      fileType: {
        default: "file",
      },
      uploadIndex: {
        default: 1,
      },
      totalUploads: {
        default: 1,
      },
    };
  },

  parseHTML() {
    return [
      {
        tag: "div[data-type='loader-placeholder']",
      },
    ];
  },

  renderHTML({ HTMLAttributes }) {
    return [
      "div",
      mergeAttributes(HTMLAttributes, { "data-type": "loader-placeholder" }),
    ];
  },

  addNodeView() {
    return ReactNodeViewRenderer(LoaderPlaceholderComponent);
  },

  addCommands() {
    return {
      setLoaderPlaceholder:
        (options) =>
        ({ commands }) => {
          return commands.insertContent({
            type: this.name,
            attrs: {
              ...options,
              uploadId: options.uploadId ?? createUploadId(),
            },
          });
        },
    };
  },
});

export default LoaderPlaceholder;
