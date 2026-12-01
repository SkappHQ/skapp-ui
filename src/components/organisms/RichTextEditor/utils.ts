import type { Editor, JSONContent } from "@tiptap/react";

import LoaderPlaceholder from "./LoaderPlaceholder";

export { createUploadId } from "./LoaderPlaceholder";

export const checkFileSizeLimit = (
  file: File,
  maxFileSizeInMB: number,
  onFileLimitExceeded?: (file: File, maxSizeInMB: number) => void,
): boolean => {
  const fileSizeInMB = file.size / (1024 * 1024);
  if (fileSizeInMB > maxFileSizeInMB) {
    if (onFileLimitExceeded) {
      onFileLimitExceeded(file, maxFileSizeInMB);
    }
    return false;
  }
  return true;
};

/**
 * Converts a base64 data URI string into a File object suitable for uploading.
 */
export const dataUriToFile = (dataUri: string, fileName: string): File => {
  const [header, base64Data] = dataUri.split(",");
  const mimeMatch = /data:([^;]+);/.exec(header);
  const mimeType = mimeMatch ? mimeMatch[1] : "image/png";
  const byteString = atob(base64Data);
  const byteArray = new Uint8Array(byteString.length);
  for (let i = 0; i < byteString.length; i++) {
    byteArray[i] = byteString.codePointAt(i) ?? 0;
  }
  return new File([byteArray], fileName, { type: mimeType });
};

const findLoaderPlaceholderRange = (
  editor: Editor,
  uploadId: string,
): { from: number; to: number } | null => {
  if (!uploadId) return null;

  let range: { from: number; to: number } | null = null;

  editor.view.state.doc.descendants((node, pos) => {
    if (range) return false;
    if (
      node.type.name === LoaderPlaceholder.name &&
      node.attrs.uploadId === uploadId
    ) {
      range = { from: pos, to: pos + node.nodeSize };
      return false;
    }
  });

  return range;
};

const hasUsableSource = (content: JSONContent | string): boolean => {
  if (typeof content === "string") return content.length > 0;
  if (!content.attrs || !("src" in content.attrs)) return true;
  return typeof content.attrs.src === "string" && content.attrs.src.length > 0;
};

export const resolveLoaderPlaceholder = (
  editor: Editor,
  uploadId: string,
  content?: JSONContent | string,
): boolean => {
  if (editor.isDestroyed) return false;

  const resolvedContent =
    content && hasUsableSource(content) ? content : undefined;
  const range = findLoaderPlaceholderRange(editor, uploadId);

  if (!range) {
    if (resolvedContent) {
      editor.chain().insertContent(resolvedContent).run();
    }
    return false;
  }

  if (resolvedContent) {
    editor
      .chain()
      .insertContentAt(range, resolvedContent, { updateSelection: false })
      .run();
  } else {
    editor.chain().deleteRange(range).run();
  }

  return true;
};

export const getFileExtension = (fileName: string): string =>
  fileName.split(".").pop()?.toLowerCase() || "";

export const formatFileSize = (bytes: number): string => {
  if (bytes === 0) return "0 Bytes";
  const k = 1024;
  const sizes = ["Bytes", "KB", "MB", "GB", "TB"];
  const i = Math.min(
    Math.max(Math.floor(Math.log(bytes) / Math.log(k)), 0),
    sizes.length - 1,
  );
  return `${Number.parseFloat((bytes / Math.pow(k, i)).toFixed(2))} ${sizes[i]}`;
};

export const getImageNodeName = (editor: Editor): string =>
  editor.schema.nodes.imageResize ? "imageResize" : "image";
