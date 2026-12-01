import React from "react";
import { AvatarProps, ButtonV2, Avatar } from "../../atoms";
import RichTextEditor, {
  MentionItem,
  RichTextEditorTextsProps,
} from "../../organisms/RichTextEditor/RichTextEditor";
import { useImageLoadRetry } from "../../../hooks";
import DOMPurify from "dompurify";

export interface CommentSectionProps {
  commentId: string;
  avatarProps: AvatarProps;
  timestamp: string;
  content: string;
  isEditing: boolean;
  isCurrentUserComment: boolean;
  editedContent: string;
  isDeleted?: boolean;
  isReply?: boolean;
  userStatus?: string;
  editorTexts?: RichTextEditorTextsProps;
  editorButtonLabels: { cancel?: string; comment?: string };
  actionButtonLabels: {
    reply: string;
    edit: string;
    delete: string;
  };
  ariaLabels?: {
    card?: string;
    labelledby?: string;
  };
  isLoading?: boolean;
  mentionSuggestions?: MentionItem[];
  maxFileSizeInMB?: number;
  onReplyClick: () => void;
  onEditClick: () => void;
  onDeleteClick: () => void;
  onCancelEdit: () => void;
  onSaveEdit: () => void;
  setEditedContent: (value: string) => void;
  onImageUpload: (file: File) => Promise<string>;
  onFileLimitExceeded?: (file: File, maxSizeInMB: number) => void;
  onFileUpload: (file: File) => Promise<string>;
}

const CommentSection: React.FC<CommentSectionProps> = ({
  commentId,
  avatarProps,
  timestamp,
  isEditing,
  isCurrentUserComment,
  editedContent,
  isDeleted = false,
  isReply = false,
  userStatus,
  editorTexts,
  editorButtonLabels,
  actionButtonLabels,
  ariaLabels,
  isLoading = false,
  mentionSuggestions,
  maxFileSizeInMB = 10,
  onReplyClick,
  onEditClick,
  onDeleteClick,
  onCancelEdit,
  onSaveEdit,
  setEditedContent,
  onImageUpload,
  onFileLimitExceeded,
  onFileUpload,
}) => {
  const contentRef = useImageLoadRetry<HTMLDivElement>();

  return (
    <div
      className="relative focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
      tabIndex={0}
      role="group"
      aria-label={ariaLabels?.card}
      aria-labelledby={ariaLabels?.labelledby}
    >
      <div className="flex gap-3">
        <Avatar
          id={`avatar-${avatarProps?.id}`}
          src={isDeleted && !isReply ? undefined : avatarProps?.src}
          alt={isDeleted && !isReply ? "" : avatarProps?.alt}
          firstName={isDeleted && !isReply ? undefined : avatarProps?.firstName}
          lastName={isDeleted && !isReply ? undefined : avatarProps?.lastName}
          size={avatarProps?.size ?? "sm"}
          isPlaceholder={avatarProps?.isPlaceholder}
        />
        <div className="min-w-0 flex-1">
          {!(isDeleted && !isReply) && (
            <div className="mb-2 flex items-center gap-2">
              <div className="subtitle3 text-secondary-text truncate">
                {`${avatarProps?.firstName} ${avatarProps?.lastName}`}
                {userStatus && ` ${userStatus}`}
              </div>

              <div className="body3 text-secondary-icon truncate">
                {timestamp}
              </div>
            </div>
          )}

          <div>
            {isEditing ? (
              <div className="mb-2">
                <RichTextEditor
                  key={`edit-${commentId}`}
                  initialContent={editedContent}
                  setContent={setEditedContent}
                  mentionSuggestions={mentionSuggestions}
                  editable={true}
                  minHeight="160px"
                  showToolbar={true}
                  texts={editorTexts}
                  maxFileSizeInMB={maxFileSizeInMB}
                  onImageUpload={onImageUpload}
                  onFileLimitExceeded={onFileLimitExceeded}
                  onFileUpload={onFileUpload}
                />
                <div className="mt-2 flex justify-end gap-2">
                  <ButtonV2
                    type="button"
                    onClick={onCancelEdit}
                    variant="tertiary"
                  >
                    {editorButtonLabels.cancel}
                  </ButtonV2>
                  <ButtonV2
                    type="button"
                    onClick={onSaveEdit}
                    isLoading={isLoading}
                  >
                    {editorButtonLabels.comment}
                  </ButtonV2>
                </div>
              </div>
            ) : (
              <div
                ref={contentRef}
                className={`body2 ${isDeleted ? "text-secondary-icon mt-2" : "mb-2 text-black"}`}
                dangerouslySetInnerHTML={{
                  __html: DOMPurify.sanitize(editedContent),
                }}
              ></div>
            )}
            {!isEditing && !(isDeleted && !isReply) && (
              <div className="flex items-center gap-4">
                <button
                  onClick={onReplyClick}
                  className="text-secondary-icon hover:text-primary-accent flex cursor-pointer items-center gap-1 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
                >
                  <div className="body3">{actionButtonLabels.reply}</div>
                </button>
                {isCurrentUserComment && (
                  <button
                    onClick={onEditClick}
                    className="text-secondary-icon hover:text-primary-accent flex cursor-pointer items-center gap-1 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
                  >
                    <div className="body3">{actionButtonLabels.edit}</div>
                  </button>
                )}
                {isCurrentUserComment && (
                  <button
                    onClick={onDeleteClick}
                    className="text-secondary-icon hover:text-semantic-red-accent flex cursor-pointer items-center gap-1 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
                  >
                    <div className="body3">{actionButtonLabels.delete}</div>
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CommentSection;
