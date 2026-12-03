/* eslint-disable react/prop-types */
import React, { useEffect, useRef } from "react";
import Color from "@tiptap/extension-color";
import Link from "@tiptap/extension-link";
import Mention from "@tiptap/extension-mention";
import { Table } from "@tiptap/extension-table";
import TableCell from "@tiptap/extension-table-cell";
import TableHeader from "@tiptap/extension-table-header";
import TableRow from "@tiptap/extension-table-row";
import TaskItem from "@tiptap/extension-task-item";
import TaskList from "@tiptap/extension-task-list";
import { TextStyle } from "@tiptap/extension-text-style";
import Underline from "@tiptap/extension-underline";
import { useEditor } from "@tiptap/react";
import { ReactRenderer } from "@tiptap/react";
import type {
  SuggestionProps,
  SuggestionKeyDownProps,
} from "@tiptap/suggestion";

import { Editor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import ImageResize from "tiptap-extension-resize-image";
import MentionSuggestions, {
  MentionSuggestionsRef,
  MentionItem,
} from "./MentionSuggestions";
import FileAttachment from "./FileAttachment";
import VideoNode from "./VideoNode";
import LoaderPlaceholder from "./LoaderPlaceholder";
import { observePopupPosition, positionPopup } from "./positionPopup";
import {
  checkFileSizeLimit,
  createUploadId,
  dataUriToFile,
  formatFileSize,
  getFileExtension,
  getImageNodeName,
  resolveLoaderPlaceholder,
} from "./utils";

import { attachImageLoadRetry } from "../../../utils/imageUtils";
import RichTextEditorToolbar from "./RichTextEditorToolbar";
import EmptyTable from "./EmptyTable";

// Export MentionItem type for external use
export type { MentionItem };

export interface ColorOption {
  id: string;
  name: string;
  value: string;
  color: string;
}

export interface RichTextEditorTextsProps {
  bold?: string;
  italic?: string;
  underline?: string;
  strikethrough?: string;
  removeLink?: string;
  addLink?: string;
  codeBlock?: string;
  fontColor?: string;
  bulletList?: string;
  orderedList?: string;
  taskList?: string;
  attach?: string;
  image?: string;
  mention?: string;
  insertTable?: string;
  inlineCode?: string;
  colorPickerAriaLabel?: string;
  linkDialog?: {
    urlLabel: string;
    linkTextLabel: string;
    urlPlaceholder: string;
    linkTextPlaceholder: string;
    cancelButton: string;
    addButton: string;
    updateButton: string;
  };
}

export interface RichTextEditorAriaLabels {
  editor?: string;
  task?: string;
  checked?: string;
  unchecked?: string;
}

export interface RichTextEditorProps {
  initialContent?: string;
  setContent: (html: string) => void;
  onImageUpload: (file: File) => Promise<string>;
  onFileUpload: (file: File) => Promise<string>;
  onFileLimitExceeded?: (file: File, maxSizeInMB: number) => void;
  placeholder?: string;
  editable?: boolean;
  height?: string;
  minHeight?: string;
  maxHeight?: string;
  className?: string;
  showToolbar?: boolean;
  mentionSuggestions?: MentionItem[];
  mentionPopupWidth?: string;
  colors?: ColorOption[];
  texts?: RichTextEditorTextsProps;
  maxFileSizeInMB?: number;
  ariaLabels?: RichTextEditorAriaLabels;
}

const RichTextEditor: React.FC<RichTextEditorProps> = ({
  initialContent = "",
  setContent,
  placeholder = "",
  editable = true,
  minHeight = "260px",
  className = "",
  showToolbar = true,
  mentionSuggestions = [],
  mentionPopupWidth = "w-80",
  colors = [],
  onImageUpload,
  onFileUpload,
  onFileLimitExceeded,
  maxFileSizeInMB = 10,
  texts,
  ariaLabels,
}) => {
  const editorContainerRef = useRef<HTMLDivElement>(null);

  // Mention suggestion functionality
  const renderMentionSuggestions = () => ({
    items: ({ query }: { query: string }) => {
      return mentionSuggestions
        .filter(
          (item) =>
            item.label.toLowerCase().includes(query.toLowerCase()) ||
            (item.email &&
              item.email.toLowerCase().includes(query.toLowerCase())),
        )
        .slice(0, 5);
    },

    render: () => {
      let component: ReactRenderer<MentionSuggestionsRef>;
      let container: HTMLDivElement | null = null;
      let stopAutoUpdate: (() => void) | undefined;
      let getCaretRect: (() => DOMRect | null) | null | undefined;

      const updatePosition = () => {
        const caretRect = getCaretRect?.();
        if (!caretRect || !container) return;

        positionPopup(caretRect, container);
      };

      return {
        onStart: (props: SuggestionProps) => {
          stopAutoUpdate?.();
          stopAutoUpdate = undefined;
          container?.remove();

          component = new ReactRenderer(MentionSuggestions, {
            props: {
              ...props,
              width: mentionPopupWidth,
            },
            editor: props.editor,
          });

          container = document.createElement("div");
          Object.assign(container.style, {
            position: "fixed",
            top: "0",
            left: "0",
            visibility: "hidden",
            width: "max-content",
            zIndex: "1000",
          });
          container.appendChild(component.element);
          document.body.appendChild(container);

          getCaretRect = props.clientRect;
          updatePosition();

          stopAutoUpdate = observePopupPosition(updatePosition);
        },

        onUpdate: (props: SuggestionProps) => {
          component.updateProps({ ...props, width: mentionPopupWidth });

          getCaretRect = props.clientRect;
          updatePosition();
        },

        onKeyDown: (props: SuggestionKeyDownProps) => {
          if (props.event.key === "Escape") {
            return true;
          }
          return component.ref?.onKeyDown(props) ?? false;
        },

        onExit: () => {
          stopAutoUpdate?.();
          stopAutoUpdate = undefined;
          getCaretRect = null;
          container?.remove();
          container = null;
          component.destroy();
        },
      };
    },
  });

  const editor = useEditor({
    content: initialContent,
    immediatelyRender: false,
    editable: editable,
    onUpdate: ({ editor }: { editor: Editor }) => {
      const htmlContent = editor.getHTML();
      setContent(htmlContent);
    },
    extensions: [
      StarterKit.configure({
        paragraph: {
          HTMLAttributes: {
            style:
              "body2 line-height: 1.6; margin-top: 8px; margin-bottom: 8px;",
          },
        },
        bulletList: {
          keepMarks: true,
          HTMLAttributes: {
            style:
              "margin-left: 24px; margin-top: 8px; margin-bottom: 8px; font-family: var(--app-font); list-style-type: disc;",
          },
        },
        orderedList: {
          keepMarks: true,
          HTMLAttributes: {
            style:
              "margin-left: 24px; margin-top: 8px; margin-bottom: 8px; font-family: var(--app-font); list-style-type: decimal;",
          },
        },
        code: {
          HTMLAttributes: {
            style:
              "font-family: 'SFMono-Regular', 'Consolas', 'Menlo', monospace; font-size: 13px; line-height: 1.4; background-color: #F4F5F7; border: none; border-radius: 4px; padding: 2px 4px;",
          },
        },
        codeBlock: {
          HTMLAttributes: {
            style:
              "font-family: 'SFMono-Regular', 'Consolas', 'Menlo', monospace; font-size: 13px; line-height: 1.4; background-color: #F7F8F9; border: 1px solid #EAEAEA; border-radius: 4px; padding: 16px; margin-top: 12px; margin-bottom: 12px; overflow-x: auto;",
          },
        },
        heading: {
          levels: [1, 2, 3, 4, 5, 6],
          HTMLAttributes: {
            style: "font-family: var(--app-font);",
          },
        },
      }),
      TextStyle,
      Color.configure({ types: ["textStyle"] }),
      Underline,
      TaskList,
      TaskItem.configure({
        HTMLAttributes: {
          style:
            "display: flex; flex-direction: row; align-items: center; gap: 8px; font-family: var(--app-font);",
        },
        a11y:
          ariaLabels?.task && ariaLabels?.checked && ariaLabels?.unchecked
            ? {
                checkboxLabel: (node, checked) =>
                  `${ariaLabels.task} ${node.textContent?.trim()} ${
                    checked ? ariaLabels.checked : ariaLabels.unchecked
                  }`,
              }
            : undefined,
      }),
      Table.configure({
        resizable: true,
        HTMLAttributes: {
          style:
            "border-collapse: collapse; table-layout: fixed; width: 100%; margin: 0; overflow: hidden; border: 1px solid #DFE1E6; font-family: var(--app-font);",
        },
      }),
      TableRow.configure({
        HTMLAttributes: {
          style: "border: 1px solid #DFE1E6; font-family: var(--app-font);",
        },
      }),
      TableCell.configure({
        HTMLAttributes: {
          style:
            "min-width: 1em; border: 1px solid #DFE1E6; padding: 8px; vertical-align: top; box-sizing: border-box; position: relative; background-color: white; font-family: var(--app-font);",
        },
      }),
      TableHeader.configure({
        HTMLAttributes: {
          style:
            "min-width: 1em; border: 1px solid #DFE1E6; padding: 8px; vertical-align: top; box-sizing: border-box; position: relative; font-weight: bold; text-align: left; background-color: #FAFBFC; font-family: var(--app-font);",
        },
      }),
      Mention.configure({
        HTMLAttributes: {
          style:
            "background-color: #DEEBFF; border-radius: 4px; padding: 2px 6px; color: inherit; text-decoration: none; font-family: var(--app-font); font-weight: 500;",
        },
        renderHTML({ options, node, suggestion }) {
          return [
            "span",
            options.HTMLAttributes,
            ["span", { "aria-hidden": "true" }, suggestion?.char ?? "@"],
            node.attrs.label ?? node.attrs.id,
          ];
        },
        suggestion: renderMentionSuggestions(),
      }),
      Link.configure({
        openOnClick: false,
        HTMLAttributes: {
          style:
            "color: #0052CC; text-decoration: underline; cursor: pointer; font-family: var(--app-font);",
        },
      }),
      ImageResize.configure({
        inline: false,
        allowBase64: true,
        HTMLAttributes: {},
      }),
      FileAttachment.configure({
        HTMLAttributes: {},
      }),
      VideoNode.configure({
        HTMLAttributes: {},
      }),
      LoaderPlaceholder.configure({
        HTMLAttributes: {},
      }),
      EmptyTable,
    ],
    editorProps: {
      attributes: {
        placeholder: placeholder,
        style: "font-family: var(--app-font);",
        role: "textbox",
        "aria-multiline": "true",
        ...(ariaLabels?.editor && { "aria-label": ariaLabels.editor }),
      },
    },
  });

  // Update editor content when initialContent changes
  useEffect(() => {
    if (editor && initialContent !== editor.getHTML()) {
      editor.commands.setContent(initialContent);
    }
  }, [editor, initialContent]);

  // Apply custom ProseMirror styles
  useEffect(() => {
    if (!editor || !editorContainerRef.current) return;

    const proseMirrorElement = editorContainerRef.current.querySelector(
      ".ProseMirror",
    ) as HTMLElement;
    if (!proseMirrorElement) return;

    // Apply each style property
    Object.entries({
      minHeight: minHeight,
      overflowY: "auto",
      whiteSpace: "pre-wrap",
    }).forEach(([property, value]) => {
      if (value !== undefined) {
        // Convert camelCase to kebab-case for CSS properties
        const cssProperty = property.replace(/([A-Z])/g, "-$1").toLowerCase();
        proseMirrorElement.style.setProperty(cssProperty, value);
      }
    });
  }, [editor, minHeight]);

  // Add drag and drop support for images
  useEffect(() => {
    if (!editor) return;

    const handleDrop = async (event: DragEvent) => {
      event.preventDefault();

      const editorElement = event.currentTarget as HTMLElement;
      editorElement.removeAttribute("data-drop-target");

      const files = Array.from(event.dataTransfer?.files || []);
      const totalFiles = files.length;

      const dropCoords = editor.view.posAtCoords({
        left: event.clientX,
        top: event.clientY,
      });
      let anchorPos: number | undefined = dropCoords?.pos;

      for (let index = 0; index < files.length; index++) {
        const file = files[index];

        // Check file size limit before processing
        if (!checkFileSizeLimit(file, maxFileSizeInMB, onFileLimitExceeded)) {
          continue; // Skip this file if it exceeds the limit
        }

        // Determine file type and insert loading placeholder
        let fileType: "image" | "video" | "file" = "file";
        if (file.type.startsWith("image/")) {
          fileType = "image";
        } else if (file.type.startsWith("video/")) {
          fileType = "video";
        }

        // Insert loading placeholder first
        const uploadId = createUploadId();
        editor
          .chain()
          .focus(anchorPos)
          .setLoaderPlaceholder({
            uploadId: uploadId,
            fileName: file.name,
            fileType: fileType,
            uploadIndex: index + 1,
            totalUploads: totalFiles > 1 ? totalFiles : undefined,
          })
          .run();
        anchorPos = undefined;

        try {
          if (file.type.startsWith("image/")) {
            // Handle image files
            const url = await onImageUpload(file);

            resolveLoaderPlaceholder(editor, uploadId, {
              type: getImageNodeName(editor),
              attrs: {
                src: url,
                alt: file.name,
                title: file.name,
              },
            });
          } else if (file.type.startsWith("video/")) {
            // Handle video files
            const url = await onFileUpload(file);

            resolveLoaderPlaceholder(editor, uploadId, {
              type: VideoNode.name,
              attrs: {
                src: url,
                fileName: file.name,
                fileType: file.type,
              },
            });
          } else {
            // Handle other file types
            const url = await onFileUpload(file);

            resolveLoaderPlaceholder(editor, uploadId, {
              type: FileAttachment.name,
              attrs: {
                src: url,
                fileName: file.name,
                fileSize: formatFileSize(file.size),
                fileExtension: getFileExtension(file.name),
              },
            });
          }
        } catch (error) {
          console.error("Error uploading file:", error);

          // Remove the loader placeholder on error
          resolveLoaderPlaceholder(editor, uploadId);
        }
      }
    };

    const handleDragOver = (event: DragEvent) => {
      event.preventDefault();
      const editorElement = event.currentTarget as HTMLElement;
      editorElement.setAttribute("data-drop-target", "true");
    };

    const handleDragLeave = (event: DragEvent) => {
      const editorElement = event.currentTarget as HTMLElement;
      const rect = editorElement.getBoundingClientRect();
      const x = event.clientX;
      const y = event.clientY;

      // Only remove the drop target when actually leaving the editor
      if (x < rect.left || x > rect.right || y < rect.top || y > rect.bottom) {
        editorElement.removeAttribute("data-drop-target");
      }
    };

    const editorElement = editor.view.dom;
    editorElement.addEventListener("drop", handleDrop);
    editorElement.addEventListener("dragover", handleDragOver);
    editorElement.addEventListener("dragleave", handleDragLeave);

    return () => {
      editorElement.removeEventListener("drop", handleDrop);
      editorElement.removeEventListener("dragover", handleDragOver);
      editorElement.removeEventListener("dragleave", handleDragLeave);
    };
  }, [
    editor,
    onImageUpload,
    onFileUpload,
    onFileLimitExceeded,
    maxFileSizeInMB,
  ]);

  // Add paste support for images and files
  useEffect(() => {
    if (!editor) return;

    const handlePaste = async (event: ClipboardEvent) => {
      const clipboardData = event.clipboardData;
      if (clipboardData && clipboardData.files.length > 0) {
        event.preventDefault();

        const files = Array.from(clipboardData.files);
        const totalFiles = files.length;

        for (let index = 0; index < files.length; index++) {
          const file = files[index];

          // Check file size limit before processing
          if (!checkFileSizeLimit(file, maxFileSizeInMB, onFileLimitExceeded)) {
            continue; // Skip this file if it exceeds the limit
          }

          // Determine file type and insert loading placeholder
          let fileType: "image" | "video" | "file" = "file";
          if (file.type.startsWith("image/")) {
            fileType = "image";
          } else if (file.type.startsWith("video/")) {
            fileType = "video";
          }

          // Insert loading placeholder first
          const uploadId = createUploadId();
          editor
            .chain()
            .focus()
            .setLoaderPlaceholder({
              uploadId: uploadId,
              fileName: file.name,
              fileType: fileType,
              uploadIndex: index + 1,
              totalUploads: totalFiles > 1 ? totalFiles : undefined,
            })
            .run();

          try {
            if (file.type.startsWith("image/")) {
              // Handle image files
              const url = await onImageUpload(file);

              resolveLoaderPlaceholder(editor, uploadId, {
                type: getImageNodeName(editor),
                attrs: {
                  src: url,
                  alt: file.name,
                  title: file.name,
                },
              });
            } else if (file.type.startsWith("video/")) {
              // Handle video files
              const url = await onFileUpload(file);

              resolveLoaderPlaceholder(editor, uploadId, {
                type: VideoNode.name,
                attrs: {
                  src: url,
                  fileName: file.name,
                  fileType: file.type,
                },
              });
            } else {
              // Handle other file types
              const url = await onFileUpload(file);

              resolveLoaderPlaceholder(editor, uploadId, {
                type: FileAttachment.name,
                attrs: {
                  src: url,
                  fileName: file.name,
                  fileSize: formatFileSize(file.size),
                  fileExtension: getFileExtension(file.name),
                },
              });
            }
          } catch (error) {
            console.error("Error uploading pasted file:", error);

            // Remove the loader placeholder on error
            resolveLoaderPlaceholder(editor, uploadId);
          }
        }
      }
    };

    const editorElement = editor.view.dom;
    editorElement.addEventListener("paste", handlePaste);

    return () => {
      editorElement.removeEventListener("paste", handlePaste);
    };
  }, [
    editor,
    onImageUpload,
    onFileUpload,
    onFileLimitExceeded,
    maxFileSizeInMB,
  ]);

  // Handle paste of HTML content with embedded base64 images (e.g., from Google Docs, Microsoft Word)
  // Uses capture phase on the container so we intercept before TipTap processes the paste
  useEffect(() => {
    if (!editor || !editorContainerRef.current) return;

    const container = editorContainerRef.current;

    const handleHtmlImagePaste = async (event: Event) => {
      const clipboardEvent = event as ClipboardEvent;
      const clipboardData = clipboardEvent.clipboardData;
      if (!clipboardData) return;

      // Files from the OS are handled by the existing paste listener
      if (clipboardData.files.length > 0) return;

      const html = clipboardData.getData("text/html");
      if (!html) return;

      // Parse the pasted HTML and find all base64 image elements
      const parser = new DOMParser();
      const parsedDoc = parser.parseFromString(html, "text/html");
      const imgElements = Array.from(parsedDoc.querySelectorAll("img"));
      const base64Imgs = imgElements.filter((img) =>
        img.src.startsWith("data:image/"),
      );

      // Only intercept when there are base64-encoded images embedded in the HTML
      if (base64Imgs.length === 0) return;

      // Stop the event from reaching TipTap's paste handler
      event.preventDefault();
      event.stopPropagation();

      const uploadId = createUploadId();
      editor
        .chain()
        .focus()
        .setLoaderPlaceholder({
          uploadId: uploadId,
          fileName: `${base64Imgs.length} image${base64Imgs.length > 1 ? "s" : ""}`,
          fileType: "image",
        })
        .run();

      try {
        // Upload base64 images sequentially to avoid overwhelming the upload backend
        for (let index = 0; index < base64Imgs.length; index++) {
          const img = base64Imgs[index];
          const originalSrc = img.src;
          const mimeMatch = /^data:([^;]+);base64,/.exec(originalSrc);
          const mimeType = mimeMatch ? mimeMatch[1] : "image/png";
          const ext = mimeType.split("/")[1]?.split("+")[0] || "png";
          const fileName = `pasted-image-${Date.now()}-${index}.${ext}`;
          const file = dataUriToFile(originalSrc, fileName);

          if (!checkFileSizeLimit(file, maxFileSizeInMB, onFileLimitExceeded)) {
            img.remove();
            continue;
          }

          try {
            const uploadedUrl = await onImageUpload(file);
            img.setAttribute("src", uploadedUrl);
          } catch (error) {
            console.error("Error uploading pasted embedded image:", error);
            img.remove();
          }
        }

        resolveLoaderPlaceholder(editor, uploadId, parsedDoc.body.innerHTML);
      } catch (error) {
        console.error("Error processing pasted HTML images:", error);
        resolveLoaderPlaceholder(editor, uploadId, html);
      }
    };

    container.addEventListener("paste", handleHtmlImagePaste, true);

    return () => {
      container.removeEventListener("paste", handleHtmlImagePaste, true);
    };
  }, [editor, onImageUpload, onFileLimitExceeded, maxFileSizeInMB]);

  // Reload content images whose first load drops, e.g. a reset connection to the CDN
  useEffect(() => {
    if (!editor) return;

    const proseMirrorElement = editor.view.dom;

    return attachImageLoadRetry(proseMirrorElement);
  }, [editor]);

  return (
    <div
      ref={editorContainerRef}
      className={`border-secondary-accent relative w-full rounded-lg border ${className}`}
    >
      {showToolbar && texts && (
        <RichTextEditorToolbar
          editor={editor}
          colors={colors}
          texts={texts}
          onImageUpload={onImageUpload}
          onFileUpload={onFileUpload}
          onFileLimitExceeded={onFileLimitExceeded}
          maxFileSizeInMB={maxFileSizeInMB}
        />
      )}

      <div className="drop-zone h-full">
        <EditorContent editor={editor} className="tiptap h-full" />
      </div>

      <div
        id="rte-overlay"
        className="pointer-events-none absolute inset-0 z-50"
      />
    </div>
  );
};

export default RichTextEditor;
