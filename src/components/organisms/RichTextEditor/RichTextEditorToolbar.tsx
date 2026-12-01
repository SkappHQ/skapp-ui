import React, { FC, useState, useRef, useEffect } from "react";
import { createPortal } from "react-dom";
import AttachmentIcon from "../../../icons/AttachmentIcon";
import BoldIcon from "../../../icons/BoldIcon";
import CodeBlockIcon from "../../../icons/CodeBlockIcon";
import DropdownArrowIcon from "../../../icons/DropdownArrowIcon";
import ImageIcon from "../../../icons/ImageIcon";
import InlineCodeIcon from "../../../icons/InlineCodeIcon";
import ItalicIcon from "../../../icons/ItalicIcon";
import LinkIcon from "../../../icons/LinkIcon";
import MentionIcon from "../../../icons/MentionIcon";
import OrderedListIcon from "../../../icons/OrderedListIcon";
import StrikeThroughIcon from "../../../icons/StrikeThroughIcon";
import TableIcon from "../../../icons/TableIcon";
import UnderlineIcon from "../../../icons/UnderlineIcon";
import UnorderedListIcon from "../../../icons/UnorderedListIcon";
import LinkDialog from "./LinkDialog";
import RichTextEditorToolbarButton from "./RichTextEditorToolbarButton";
import TablePicker from "./TablePicker";
import TextVariantPicker from "./TextVariantPicker";
import ColorPickerPopover from "./ColorPicker";
import Spinner from "../../atoms/Spinner/Spinner";
import FileAttachment from "./FileAttachment";
import VideoNode from "./VideoNode";
import { Editor } from "@tiptap/react";
import { TickIcon } from "../../../icons";
import {
  checkFileSizeLimit,
  createUploadId,
  formatFileSize,
  getFileExtension,
  getImageNodeName,
  resolveLoaderPlaceholder,
} from "./utils";

interface ColorOption {
  id: string;
  name: string;
  value: string;
  color: string;
}

interface Props {
  editor: Editor | null;
  colors?: ColorOption[];
  onImageUpload: (file: File) => Promise<string>;
  onFileUpload: (file: File) => Promise<string>;
  onFileLimitExceeded?: (file: File, maxSizeInMB: number) => void;
  maxFileSizeInMB?: number;
  texts: {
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
      urlLabel?: string;
      linkTextLabel?: string;
      urlPlaceholder?: string;
      linkTextPlaceholder?: string;
      cancelButton?: string;
      addButton?: string;
      updateButton?: string;
    };
  };
}

/**
 * Computes and continuously tracks the `{ top, left }` position anchored
 * below a given element. Listeners are only active while `open` is true.
 */
const useAnchoredPosition = (
  ref: React.RefObject<HTMLElement | null>,
  open: boolean,
  offset = 0,
) => {
  const [pos, setPos] = useState({ top: 0, left: 0 });

  useEffect(() => {
    if (!open) return;

    const update = () => {
      const rect = ref.current?.getBoundingClientRect();
      if (rect) setPos({ top: rect.bottom + offset, left: rect.left });
    };

    update();
    window.addEventListener("scroll", update, true);
    window.addEventListener("resize", update);

    return () => {
      window.removeEventListener("scroll", update, true);
      window.removeEventListener("resize", update);
    };
  }, [open, ref, offset]);

  return pos;
};

const RichTextEditorToolbar: FC<Props> = ({
  editor,
  colors: _colors,
  onImageUpload,
  onFileUpload,
  onFileLimitExceeded,
  maxFileSizeInMB = 10,
  texts,
}) => {
  const [open, setOpen] = useState<boolean>(false);
  const [colorOpen, setColorOpen] = useState<boolean>(false);
  const [linkOpen, setLinkOpen] = useState<boolean>(false);
  const [isImageUploading, setIsImageUploading] = useState<boolean>(false);
  const [isFileUploading, setIsFileUploading] = useState<boolean>(false);
  const [, forceUpdate] = useState({});
  const fileInputRef = useRef<HTMLInputElement>(null);
  const attachmentInputRef = useRef<HTMLInputElement>(null);

  const anchorRef = useRef<HTMLButtonElement>(null);
  const popRef = useRef<HTMLDivElement>(null);
  const colorBtnRef = useRef<HTMLButtonElement>(null);
  const linkBtnRef = useRef<HTMLButtonElement>(null);

  const tablePos = useAnchoredPosition(anchorRef, open);
  const colorPos = useAnchoredPosition(colorBtnRef, colorOpen, 6);
  const linkPos = useAnchoredPosition(linkBtnRef, linkOpen, 6);

  const [isStuck, setIsStuck] = useState<boolean>(false);
  const stickySentinelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sentinel = stickySentinelRef.current;
    if (!sentinel) return;

    const observer = new IntersectionObserver(
      ([entry]) => setIsStuck(!entry.isIntersecting),
      { threshold: 0 },
    );
    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [editor]);

  // Handle image upload
  const handleImageUpload = async (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const file = event.target.files?.[0];
    if (!file || !editor) return;

    // Check if file is an image
    if (!file.type.startsWith("image/")) {
      console.warn("Selected file is not an image");
      return;
    }

    // Check file size limit before processing
    if (!checkFileSizeLimit(file, maxFileSizeInMB, onFileLimitExceeded)) {
      // Reset the input value
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
      return;
    }

    setIsImageUploading(true);

    // Insert loading placeholder first
    const uploadId = createUploadId();
    editor
      .chain()
      .focus()
      .setLoaderPlaceholder({
        uploadId: uploadId,
        fileName: file.name,
        fileType: "image",
      })
      .run();

    try {
      // Upload using the required handler
      const imageUrl = await onImageUpload(file);

      resolveLoaderPlaceholder(editor, uploadId, {
        type: getImageNodeName(editor),
        attrs: {
          src: imageUrl,
          alt: file.name,
          title: file.name,
        },
      });
    } catch (error) {
      console.error("Error uploading image:", error);

      // Remove the loader placeholder on error
      resolveLoaderPlaceholder(editor, uploadId);
    } finally {
      setIsImageUploading(false);
    }

    // Reset the input value so the same file can be selected again
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const triggerImageUpload = () => {
    if (isImageUploading) return;
    fileInputRef.current?.click();
  };

  // Handle file upload (non-images)
  const handleFileUpload = async (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const file = event.target.files?.[0];
    if (!file || !editor) return;

    // Skip images as they are handled separately
    if (file.type.startsWith("image/")) {
      console.warn("Images should be uploaded using the image upload button");
      return;
    }

    // Check file size limit before processing
    if (!checkFileSizeLimit(file, maxFileSizeInMB, onFileLimitExceeded)) {
      // Reset the input value
      if (attachmentInputRef.current) {
        attachmentInputRef.current.value = "";
      }
      return;
    }

    setIsFileUploading(true);

    // Determine file type and insert loading placeholder
    const fileType = file.type.startsWith("video/") ? "video" : "file";

    const uploadId = createUploadId();
    editor
      .chain()
      .focus()
      .setLoaderPlaceholder({
        uploadId: uploadId,
        fileName: file.name,
        fileType: fileType,
      })
      .run();

    try {
      // Upload using the required handler
      const fileUrl = await onFileUpload(file);

      if (file.type.startsWith("video/")) {
        resolveLoaderPlaceholder(editor, uploadId, {
          type: VideoNode.name,
          attrs: {
            src: fileUrl,
            fileName: file.name,
            fileType: file.type,
          },
        });
      } else {
        resolveLoaderPlaceholder(editor, uploadId, {
          type: FileAttachment.name,
          attrs: {
            src: fileUrl,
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
    } finally {
      setIsFileUploading(false);
    }

    // Reset the input value so the same file can be selected again
    if (attachmentInputRef.current) {
      attachmentInputRef.current.value = "";
    }
  };

  const triggerFileUpload = () => {
    if (isFileUploading) return;
    attachmentInputRef.current?.click();
  };

  // Force re-render when editor selection changes
  useEffect(() => {
    if (!editor) return;

    const handleSelectionUpdate = () => {
      forceUpdate({});
    };

    editor.on("selectionUpdate", handleSelectionUpdate);
    editor.on("transaction", handleSelectionUpdate);

    return () => {
      editor.off("selectionUpdate", handleSelectionUpdate);
      editor.off("transaction", handleSelectionUpdate);
    };
  }, [editor]);

  // Handle click outside for table picker only
  useEffect(() => {
    if (!open) return;

    const onDocClick = (e: MouseEvent) => {
      const target = e.target as Node;

      // Handle table picker only
      if (
        !popRef.current?.contains(target) &&
        !anchorRef.current?.contains(target)
      ) {
        setOpen(false);
      }
    };

    const onEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", onDocClick);
    document.addEventListener("keydown", onEsc);

    return () => {
      document.removeEventListener("mousedown", onDocClick);
      document.removeEventListener("keydown", onEsc);
    };
  }, [open]);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (!open) return;
      const t = e.target as Node;
      if (!popRef.current?.contains(t) && !anchorRef.current?.contains(t))
        setOpen(false);
    };
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, [open]);

  if (!editor) return null;

  return (
    <>
      <div
        ref={stickySentinelRef}
        aria-hidden="true"
        className="pointer-events-none absolute top-0 h-px w-px"
      />
      <div
        className={`sticky top-0 z-20 bg-white ${
          isStuck
            ? "border-secondary-accent -mx-px w-[calc(100%+2px)] border-x border-t"
            : "w-full rounded-t-lg"
        }`}
      >
        {/* Hidden file input for image uploads */}
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleImageUpload}
          style={{ display: "none" }}
        />

        {/* Hidden file input for general file uploads */}
        <input
          ref={attachmentInputRef}
          type="file"
          accept="video/*,application/pdf,text/plain,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document,application/vnd.ms-excel,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,application/vnd.ms-powerpoint,application/vnd.openxmlformats-officedocument.presentationml.presentation"
          onChange={handleFileUpload}
          style={{ display: "none" }}
        />

        <div
          className="border-b-secondary-accent flex flex-wrap gap-2 rounded-t-lg border-b px-[8px] py-[8px]"
          style={{ background: "#FFFFFF" }}
        >
          <TextVariantPicker editor={editor} />

          {(texts.bold ||
            texts.italic ||
            texts.underline ||
            texts.strikethrough ||
            (texts.removeLink && texts.addLink) ||
            texts.codeBlock) && (
            <div className="border-l-secondary-accent flex min-w-0 flex-wrap gap-2 border-l px-3">
              {texts.bold && (
                <RichTextEditorToolbarButton
                  onClick={() =>
                    editor.chain().focus().toggleMark("bold").run()
                  }
                  isActive={editor.isActive("bold")}
                  title={texts.bold}
                >
                  <BoldIcon />
                </RichTextEditorToolbarButton>
              )}

              {texts.italic && (
                <RichTextEditorToolbarButton
                  onClick={() =>
                    editor.chain().focus().toggleMark("italic").run()
                  }
                  isActive={editor.isActive("italic")}
                  title={texts.italic}
                >
                  <ItalicIcon />
                </RichTextEditorToolbarButton>
              )}

              {texts.underline && (
                <RichTextEditorToolbarButton
                  onClick={() =>
                    editor.chain().focus().toggleMark("underline").run()
                  }
                  isActive={editor.isActive("underline")}
                  title={texts.underline}
                >
                  <UnderlineIcon />
                </RichTextEditorToolbarButton>
              )}

              {texts.strikethrough && (
                <RichTextEditorToolbarButton
                  onClick={() =>
                    editor.chain().focus().toggleMark("strike").run()
                  }
                  isActive={editor.isActive("strike")}
                  title={texts.strikethrough}
                >
                  <StrikeThroughIcon />
                </RichTextEditorToolbarButton>
              )}

              {texts.removeLink && texts.addLink && (
                <RichTextEditorToolbarButton
                  onClick={() => {
                    if (editor.isActive("link")) {
                      editor.chain().focus().unsetLink().run();
                    } else {
                      setLinkOpen(true);
                    }
                  }}
                  isActive={editor.isActive("link")}
                  title={
                    editor.isActive("link") ? texts.removeLink : texts.addLink
                  }
                  ref={linkBtnRef}
                >
                  <LinkIcon />
                </RichTextEditorToolbarButton>
              )}

              {texts.codeBlock && (
                <RichTextEditorToolbarButton
                  onClick={() =>
                    editor
                      .chain()
                      .focus()
                      .toggleNode("codeBlock", "paragraph")
                      .run()
                  }
                  isActive={editor.isActive("codeBlock")}
                  title={texts.codeBlock}
                >
                  <CodeBlockIcon />
                </RichTextEditorToolbarButton>
              )}
            </div>
          )}

          {texts.fontColor && (
            <div className="border-l-secondary-accent flex min-w-0 flex-wrap gap-2 border-l px-3">
              <RichTextEditorToolbarButton
                title={texts.fontColor}
                onClick={() => setColorOpen((isOpen) => !isOpen)}
                ref={colorBtnRef}
                className="h-[20px]"
              >
                <div className="relative flex flex-row items-center gap-[2px]">
                  <div className="relative">
                    A
                    <div
                      className="absolute -bottom-[2px] left-0 h-[2px] w-full"
                      style={{
                        backgroundColor:
                          editor.getAttributes("textStyle")?.color ||
                          "currentColor",
                      }}
                    />
                  </div>
                  <div
                    className={`transition-transform duration-200 ${colorOpen ? "rotate-180" : ""}`}
                  >
                    <DropdownArrowIcon />
                  </div>
                </div>
              </RichTextEditorToolbarButton>
            </div>
          )}

          {(texts.bulletList || texts.orderedList) && (
            <div className="border-l-secondary-accent flex min-w-0 flex-wrap gap-2 border-l px-3">
              {texts.bulletList && (
                <RichTextEditorToolbarButton
                  onClick={() =>
                    editor
                      .chain()
                      .focus()
                      .toggleList("bulletList", "listItem")
                      .run()
                  }
                  isActive={editor.isActive("bulletList")}
                  title={texts.bulletList}
                >
                  <UnorderedListIcon />
                </RichTextEditorToolbarButton>
              )}

              {texts.orderedList && (
                <RichTextEditorToolbarButton
                  onClick={() =>
                    editor
                      .chain()
                      .focus()
                      .toggleList("orderedList", "listItem")
                      .run()
                  }
                  isActive={editor.isActive("orderedList")}
                  title={texts.orderedList}
                >
                  <OrderedListIcon />
                </RichTextEditorToolbarButton>
              )}
            </div>
          )}

          {(texts.taskList ||
            texts.attach ||
            texts.image ||
            texts.mention ||
            texts.insertTable ||
            texts.inlineCode) && (
            <div className="border-l-secondary-accent flex min-w-0 flex-wrap gap-2 border-l px-3">
              {texts.taskList && (
                <RichTextEditorToolbarButton
                  onClick={() =>
                    editor
                      .chain()
                      .focus()
                      .toggleList("taskList", "taskItem")
                      .run()
                  }
                  isActive={editor.isActive("taskList")}
                  title={texts.taskList}
                >
                  <TickIcon />
                </RichTextEditorToolbarButton>
              )}

              {texts.attach && (
                <RichTextEditorToolbarButton
                  onClick={triggerFileUpload}
                  title={texts.attach}
                  disabled={isFileUploading}
                >
                  {isFileUploading ? <Spinner size={16} /> : <AttachmentIcon />}
                </RichTextEditorToolbarButton>
              )}

              {texts.image && (
                <RichTextEditorToolbarButton
                  onClick={triggerImageUpload}
                  title={texts.image}
                  disabled={isImageUploading}
                >
                  {isImageUploading ? <Spinner size={16} /> : <ImageIcon />}
                </RichTextEditorToolbarButton>
              )}

              {texts.mention && (
                <RichTextEditorToolbarButton
                  onClick={() => {
                    editor.chain().focus().insertContent("@").run();
                  }}
                  title={texts.mention}
                >
                  <MentionIcon />
                </RichTextEditorToolbarButton>
              )}

              {texts.insertTable && (
                <RichTextEditorToolbarButton
                  ref={anchorRef}
                  title={texts.insertTable}
                  onClick={() => setOpen((v) => !v)}
                >
                  <TableIcon />
                </RichTextEditorToolbarButton>
              )}

              {texts.inlineCode && (
                <RichTextEditorToolbarButton
                  onClick={() =>
                    editor.chain().focus().toggleMark("code").run()
                  }
                  isActive={editor.isActive("code")}
                  title={texts.inlineCode}
                >
                  <InlineCodeIcon />
                </RichTextEditorToolbarButton>
              )}
            </div>
          )}
        </div>

        {open &&
          createPortal(
            <div
              ref={popRef}
              className="fixed z-[9999]"
              style={{
                top: tablePos.top,
                left: tablePos.left,
              }}
            >
              <TablePicker
                maxDimensions={{ rows: 20, cols: 20 }}
                initialDimensions={{ rows: 5, cols: 10 }}
                onSelect={(dimensions) => {
                  editor
                    .chain()
                    .focus()
                    .insertTable({
                      rows: dimensions.rows,
                      cols: dimensions.cols,
                      withHeaderRow: true,
                    })
                    .run();

                  // Set equal column widths so the table fills the full editor width
                  const editorDom = editor.view.dom;
                  const computedStyle = globalThis.getComputedStyle(editorDom);
                  const paddingLeft =
                    Number.parseFloat(computedStyle.paddingLeft) || 0;
                  const paddingRight =
                    Number.parseFloat(computedStyle.paddingRight) || 0;
                  const contentWidth =
                    editorDom.clientWidth - paddingLeft - paddingRight;
                  if (contentWidth > 0) {
                    const baseWidth = Math.floor(
                      contentWidth / dimensions.cols,
                    );
                    const remainder =
                      contentWidth - baseWidth * dimensions.cols;
                    const { state, dispatch } = editor.view;
                    const tr = state.tr;
                    const { $from } = state.selection;
                    // Walk up to find the table node
                    let tablePos = -1;
                    for (let d = $from.depth; d >= 0; d--) {
                      if ($from.node(d).type.name === "table") {
                        tablePos = $from.before(d);
                        break;
                      }
                    }
                    if (tablePos !== -1) {
                      const tableNode = state.doc.nodeAt(tablePos);
                      if (tableNode) {
                        let colIndex = 0;
                        state.doc.nodesBetween(
                          tablePos,
                          tablePos + tableNode.nodeSize,
                          (node, pos) => {
                            if (node.type.name === "tableRow") {
                              colIndex = 0;
                            }
                            if (
                              node.type.name === "tableCell" ||
                              node.type.name === "tableHeader"
                            ) {
                              // Add the pixel remainder to the last column so
                              // all columns together fill exactly contentWidth.
                              const isLastCol =
                                colIndex === dimensions.cols - 1;
                              tr.setNodeMarkup(pos, undefined, {
                                ...node.attrs,
                                colwidth: [
                                  isLastCol ? baseWidth + remainder : baseWidth,
                                ],
                              });
                              colIndex++;
                            }
                          },
                        );
                        dispatch(tr);
                      }
                    }
                  }

                  setOpen(false);
                }}
                onClose={() => setOpen(false)}
              />
            </div>,
            document.body,
          )}

        {colorOpen &&
          createPortal(
            <div
              className="fixed z-[9999]"
              style={{
                top: colorPos.top,
                left: colorPos.left,
              }}
            >
              <ColorPickerPopover
                open={colorOpen}
                anchorEl={colorBtnRef.current}
                onClose={() => setColorOpen(false)}
                onPick={(hex) => {
                  if (!editor || !hex) return;
                  editor.chain().focus().setColor(hex).run();
                  setColorOpen(false);
                }}
              />
            </div>,
            document.body,
          )}

        {linkOpen &&
          createPortal(
            <div
              className="fixed z-[9999]"
              style={{
                top: linkPos.top,
                left: linkPos.left,
              }}
            >
              <LinkDialog
                open={linkOpen}
                anchorPosition={{
                  top: 0,
                  left: 0,
                }}
                onClose={() => setLinkOpen(false)}
                currentUrl={editor.getAttributes("link").href || ""}
                currentText={
                  editor.state.selection.empty
                    ? ""
                    : editor.state.doc.textBetween(
                        editor.state.selection.from,
                        editor.state.selection.to,
                      )
                }
                texts={{
                  urlLabel: texts.linkDialog?.urlLabel || "",
                  linkTextLabel: texts.linkDialog?.linkTextLabel || "",
                  urlPlaceholder: texts.linkDialog?.urlPlaceholder || "",
                  linkTextPlaceholder:
                    texts.linkDialog?.linkTextPlaceholder || "",
                  cancelButton: texts.linkDialog?.cancelButton || "",
                  addButton: texts.linkDialog?.addButton || "",
                  updateButton: texts.linkDialog?.updateButton || "",
                }}
                onSetLink={(url, text) => {
                  if (!editor) return;

                  const { empty } = editor.state.selection;

                  if (empty) {
                    const linkText = text || url;
                    editor
                      .chain()
                      .focus()
                      .insertContent(`<a href="${url}">${linkText}</a>`)
                      .run();
                  } else {
                    // Text selected, apply link to selection
                    editor.chain().focus().setLink({ href: url }).run();
                  }
                }}
              />
            </div>,
            document.body,
          )}
      </div>
    </>
  );
};

export default RichTextEditorToolbar;
