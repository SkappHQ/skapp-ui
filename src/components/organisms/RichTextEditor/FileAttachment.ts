import { Node, mergeAttributes } from "@tiptap/core";
import { ReactNodeViewRenderer } from "@tiptap/react";
import FileAttachmentComponent from "./FileAttachmentComponent";

export interface FileAttachmentOptions {
  HTMLAttributes: Record<string, unknown>;
}

declare module "@tiptap/core" {
  interface Commands<ReturnType> {
    fileAttachment: {
      setFileAttachment: (options: {
        src: string;
        fileName: string;
        fileSize: string;
        fileExtension: string;
      }) => ReturnType;
    };
  }
}

export const FileAttachment = Node.create<FileAttachmentOptions>({
  name: "fileAttachment",

  group: "block",

  content: "",

  atom: true,

  addOptions() {
    return {
      HTMLAttributes: {},
    };
  },

  addAttributes() {
    return {
      src: {
        default: null,
      },
      fileName: {
        default: null,
      },
      fileSize: {
        default: null,
      },
      fileExtension: {
        default: null,
      },
    };
  },

  parseHTML() {
    return [
      {
        tag: "div[data-type='file-attachment']",
      },
    ];
  },

  renderHTML({ HTMLAttributes, node }) {
    const { src, fileName, fileSize, fileExtension } = node.attrs;

    return [
      "div",
      mergeAttributes(this.options.HTMLAttributes, HTMLAttributes, {
        "data-type": "file-attachment",
        style: "margin: 8px 0; font-family: var(--app-font),sans-serif;",
      }),
      [
        "div",
        {
          style:
            "display: flex; align-items: center; gap: 12px; max-width: 384px; padding: 12px; background-color: #f9fafb; border: 1px solid #e5e7eb; border-radius: 8px;",
        },
        [
          "div",
          {
            style:
              "min-width: 40px; padding: 8px; background-color: #3b82f6; color: white; text-align: center; font-size: 12px; font-weight: bold; border-radius: 4px; text-transform: uppercase;",
          },
          fileExtension || "FILE",
        ],
        [
          "div",
          {
            style: "flex: 1; min-width: 0;",
          },
          [
            "div",
            {
              style:
                "font-size: 14px; font-weight: 500; color: #111827; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;",
            },
            [
              "a",
              {
                href: src,
                target: "_blank",
                rel: "noopener noreferrer",
                style: "color: #2563eb; text-decoration: none;",
                onmouseover: "this.style.color='#1d4ed8'",
                onmouseout: "this.style.color='#2563eb'",
              },
              fileName,
            ],
          ],
          [
            "div",
            {
              style: "margin-top: 4px; font-size: 12px; color: #6b7280;",
            },
            fileSize,
          ],
        ],
      ],
    ];
  },

  addNodeView() {
    return ReactNodeViewRenderer(FileAttachmentComponent);
  },

  addCommands() {
    return {
      setFileAttachment:
        (options) =>
        ({ commands }) => {
          return commands.insertContent({
            type: this.name,
            attrs: options,
          });
        },
    };
  },
});

export default FileAttachment;
