import { Node, mergeAttributes } from "@tiptap/core";

export interface VideoOptions {
  HTMLAttributes: Record<string, unknown>;
}

declare module "@tiptap/core" {
  interface Commands<ReturnType> {
    simpleVideo: {
      setSimpleVideo: (options: {
        src: string;
        fileName: string;
        fileType: string;
      }) => ReturnType;
    };
  }
}

export const VideoNode = Node.create<VideoOptions>({
  name: "video",

  addOptions() {
    return {
      HTMLAttributes: {},
    };
  },

  group: "block",

  content: "",

  marks: "",

  atom: true,

  addAttributes() {
    return {
      src: {
        default: null,
        parseHTML: (element) => element.getAttribute("data-src"),
        renderHTML: (attributes) => ({
          "data-src": attributes.src,
        }),
      },
      fileName: {
        default: "",
        parseHTML: (element) => element.getAttribute("data-file-name"),
        renderHTML: (attributes) => ({
          "data-file-name": attributes.fileName,
        }),
      },
      fileType: {
        default: "",
        parseHTML: (element) => element.getAttribute("data-file-type"),
        renderHTML: (attributes) => ({
          "data-file-type": attributes.fileType,
        }),
      },
    };
  },

  parseHTML() {
    return [
      {
        tag: 'div[data-type="simple-video"]',
      },
    ];
  },

  renderHTML({ HTMLAttributes, node }) {
    const { src, fileName, fileType } = node.attrs;

    if (!src) {
      return [
        "div",
        mergeAttributes(
          {
            "data-type": "simple-video",
            style:
              "margin: 8px 0; padding: 16px; border: 1px solid #EF4444; border-radius: 8px; background-color: #FEF2F2; color: #DC2626; text-align: center;",
          },
          this.options.HTMLAttributes,
          HTMLAttributes,
        ),
        ["p", {}, ""],
      ];
    }

    const videoContent = [
      "video",
      {
        controls: true,
        preload: "metadata",
        style:
          "max-width: 100%; height: auto; border-radius: 8px; border: 1px solid #E5E7EB; display: block;",
      },
      [
        "source",
        {
          src: src,
          type: fileType || "video/mp4",
        },
      ],
      "Your browser does not support the video tag.",
    ];

    const fallbackLink = [
      "div",
      {
        style: "margin-top: 8px; text-align: center;",
      },
      [
        "a",
        {
          href: src,
          target: "_blank",
          rel: "noopener noreferrer",
          style: "color: #2563EB; text-decoration: underline; font-size: 14px;",
        },
        `${fileName}`,
      ],
    ];

    const fileNameDiv = fileName
      ? [
          "div",
          {
            style:
              "font-size: 12px; color: #6B7280; margin-top: 4px; text-align: center;",
          },
          fileName,
        ]
      : null;

    return [
      "div",
      mergeAttributes(
        {
          "data-type": "simple-video",
          style: "margin: 8px 0; max-width: 100%;",
        },
        this.options.HTMLAttributes,
        HTMLAttributes,
      ),
      videoContent,
      // fallbackLink,
      // ...(fileNameDiv ? [fileNameDiv] : []),
    ];
  },

  addCommands() {
    return {
      setSimpleVideo:
        (options) =>
        ({ commands }) => {
          // Validate the options before inserting
          if (!options.src) {
            return false;
          }

          // Ensure we have a valid file type
          const fileType = options.fileType || "video/mp4";

          // Create the node with validated attributes
          return commands.insertContent({
            type: this.name,
            attrs: {
              src: options.src,
              fileName: options.fileName || "video",
              fileType: fileType,
            },
          });
        },
    };
  },
});

export default VideoNode;
