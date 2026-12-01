import React from "react";
import { Avatar, AvatarProps, ButtonV2 } from "../../atoms";
import RichTextEditor, {
  MentionItem,
  RichTextEditorTextsProps,
} from "../../organisms/RichTextEditor/RichTextEditor";

export interface ReplySectionProps {
  replyContent: string;
  activeReplyCommentId?: string;
  currentUserAvatarProps?: AvatarProps;
  editorTexts?: RichTextEditorTextsProps;
  editorButtonLabels: { cancel?: string; comment?: string };
  ariaLabels?: {
    replyLabelledby?: string;
    replyCard?: string;
  };
  applyIndentation?: boolean;
  isLoading?: boolean;
  maxFileSizeInMB?: number;
  onCancelReply: () => void;
  onSaveReply: () => void;
  setReplyContent: (value: string) => void;
  mentionSuggestions?: MentionItem[];
  onImageUpload: (file: File) => Promise<string>;
  onFileUpload: (file: File) => Promise<string>;
  onFileLimitExceeded?: (file: File, maxSizeInMB: number) => void;
}

const ReplySection: React.FC<ReplySectionProps> = ({
  replyContent,
  activeReplyCommentId,
  currentUserAvatarProps,
  editorTexts,
  editorButtonLabels,
  ariaLabels,
  applyIndentation = true,
  isLoading = false,
  mentionSuggestions,
  maxFileSizeInMB = 10,
  onCancelReply,
  onSaveReply,
  setReplyContent,
  onImageUpload,
  onFileUpload,
  onFileLimitExceeded,
}) => {
  return (
    <div
      className="relative focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
      tabIndex={0}
      role="group"
      aria-label={ariaLabels?.replyCard}
      aria-labelledby={ariaLabels?.replyLabelledby}
    >
      <div
        className="py-2"
        style={applyIndentation ? { marginLeft: `42px` } : {}}
      >
        <div className="mb-2 flex gap-3">
          <Avatar
            id={`reply-avatar-${currentUserAvatarProps?.id}`}
            src={currentUserAvatarProps?.src}
            alt={currentUserAvatarProps?.alt}
            firstName={currentUserAvatarProps?.firstName}
            lastName={currentUserAvatarProps?.lastName}
            size={"sm"}
          />
          <div className="min-w-0 flex-1">
            <RichTextEditor
              key={`reply-editor-${activeReplyCommentId}`}
              initialContent={replyContent}
              mentionSuggestions={mentionSuggestions}
              setContent={setReplyContent}
              editable={true}
              minHeight="160px"
              showToolbar={true}
              texts={editorTexts}
              maxFileSizeInMB={maxFileSizeInMB}
              onImageUpload={onImageUpload}
              onFileUpload={onFileUpload}
              onFileLimitExceeded={onFileLimitExceeded}
            />
            <div className="mt-2 flex justify-end gap-2">
              <ButtonV2
                type="button"
                onClick={onCancelReply}
                variant="tertiary"
              >
                {editorButtonLabels.cancel}
              </ButtonV2>
              <ButtonV2
                type="button"
                onClick={onSaveReply}
                isLoading={isLoading}
              >
                {editorButtonLabels.comment}
              </ButtonV2>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReplySection;
