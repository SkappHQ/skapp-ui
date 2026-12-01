import React, { useState, useCallback, useMemo, useRef } from "react";
import CommentSection from "../CommentSection/CommentSection";
import ReplySection from "../ReplySection/ReplySection";
import { DropdownArrowIcon } from "../../../icons";
import { AvatarProps, Spinner } from "../../atoms";
import { MentionItem, RichTextEditorTextsProps } from "../../organisms";

export interface CommentCardProps {
  commentId: string;
  content: string;
  avatarProps: AvatarProps;
  timestamp: string;
  replies?: CommentCardProps[];
  level?: number;
  isLast?: boolean;
  isDeleted?: boolean;
  ariaLabels?: {
    reply?: string;
    edit?: string;
    delete?: string;
    expand?: string;
    collapse?: string;
    card?: string;
    labelledby?: string;
    replyLabelledby?: string;
    replyCard?: string;
  };
  editorTexts?: RichTextEditorTextsProps;
  expandCollapseText: { expand?: string; collapse?: string };
  editorButtonLabels: { cancel?: string; comment?: string };
  actionButtonLabels: {
    reply: string;
    edit: string;
    delete: string;
  };
  currentUserAvatarProps?: AvatarProps;
  showReplyEditor?: boolean;
  isLoadingReplies?: boolean;
  isLoading?: boolean;
  activeReplyCommentId?: string;
  mentionSuggestions?: MentionItem[];
  maxFileSizeInMB?: number;
  onReply?: (id: string, content: string) => void;
  onEdit?: (id: string, content: string) => void;
  onDelete?: (id: string) => void;
  onReplyToggle?: (show: boolean) => void;
  onReplyButtonClick?: (commentId: string) => void;
  onImageUpload: (file: File) => Promise<string>;
  onFileUpload: (file: File) => Promise<string>;
  onFileLimitExceeded?: (file: File, maxSizeInMB: number) => void;
}

const CommentCard: React.FC<CommentCardProps> = ({
  commentId,
  avatarProps,
  timestamp,
  content,
  replies = [],
  mentionSuggestions = [],
  onReply,
  onEdit,
  onDelete,
  level = 0,
  isLast = false,
  isDeleted = false,
  ariaLabels = {},
  expandCollapseText = {},
  editorButtonLabels = {},
  editorTexts,
  actionButtonLabels,
  currentUserAvatarProps,
  showReplyEditor = false,
  isLoadingReplies = false,
  isLoading = false,
  activeReplyCommentId,
  maxFileSizeInMB = 10,
  onReplyToggle,
  onReplyButtonClick,
  onImageUpload,
  onFileUpload,
  onFileLimitExceeded,
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editedContent, setEditedContent] = useState(content);

  const replyContentRef = useRef("");

  const isRootComment = level === 0;
  const isCurrentUserComment = avatarProps?.id === currentUserAvatarProps?.id;

  const toggleExpanded = useCallback(() => setIsExpanded((prev) => !prev), []);

  const handleReplyClick = useCallback(() => {
    const mentionText = `@${avatarProps?.firstName ?? ""} ${avatarProps?.lastName ?? ""} `;
    replyContentRef.current = mentionText;
    onReplyButtonClick?.(commentId);
    onReplyToggle?.(true);
  }, [
    commentId,
    onReplyButtonClick,
    onReplyToggle,
    avatarProps?.firstName,
    avatarProps?.lastName,
  ]);

  const handleSaveReply = useCallback(() => {
    if (onReply && replyContentRef.current.trim()) {
      onReply(commentId, replyContentRef.current);
    }
    replyContentRef.current = "";
    onReplyToggle?.(false);
  }, [onReply, commentId, onReplyToggle]);

  const handleCancelReply = useCallback(() => {
    replyContentRef.current = "";
    onReplyToggle?.(false);
  }, [onReplyToggle]);

  const setReplyContent = useCallback((content: string) => {
    replyContentRef.current = content;
  }, []);

  const handleEditClick = useCallback(() => setIsEditing(true), []);

  const handleDeleteClick = useCallback(
    () => onDelete?.(commentId),
    [commentId, onDelete],
  );

  const handleCancelEdit = useCallback(() => {
    setIsEditing(false);
    setEditedContent(content);
  }, [content]);

  const handleSaveEdit = useCallback(() => {
    setIsEditing(false);
    onEdit?.(commentId, editedContent);
  }, [commentId, editedContent, onEdit]);

  const getVisibleReplies = () => {
    if (replies.length === 1) return replies;
    if (replies.length > 1) return isExpanded ? replies : [];
    return [];
  };

  const visibleReplies = useMemo(
    () => getVisibleReplies(),
    [replies, isExpanded],
  );
  const indentLevel = level * 32;

  // Memoize CommentSection to prevent re-renders when reply state changes
  const memoizedCommentSection = useMemo(
    () => (
      <CommentSection
        commentId={commentId}
        avatarProps={avatarProps}
        timestamp={timestamp}
        content={content}
        isEditing={isEditing}
        isCurrentUserComment={isCurrentUserComment}
        editedContent={editedContent}
        isDeleted={isDeleted}
        isReply={level > 0}
        editorTexts={editorTexts}
        editorButtonLabels={editorButtonLabels}
        actionButtonLabels={actionButtonLabels}
        ariaLabels={ariaLabels}
        isLoading={isLoading}
        mentionSuggestions={mentionSuggestions}
        maxFileSizeInMB={maxFileSizeInMB}
        onReplyClick={handleReplyClick}
        onEditClick={handleEditClick}
        onDeleteClick={handleDeleteClick}
        onCancelEdit={handleCancelEdit}
        onSaveEdit={handleSaveEdit}
        setEditedContent={setEditedContent}
        onImageUpload={onImageUpload}
        onFileUpload={onFileUpload}
        onFileLimitExceeded={onFileLimitExceeded}
      />
    ),
    [
      commentId,
      avatarProps,
      timestamp,
      content,
      isEditing,
      isCurrentUserComment,
      editedContent,
      isDeleted,
      level,
      editorTexts,
      editorButtonLabels,
      actionButtonLabels,
      ariaLabels,
      isLoading,
      mentionSuggestions,
      maxFileSizeInMB,
      handleReplyClick,
      handleEditClick,
      handleDeleteClick,
      handleCancelEdit,
      handleSaveEdit,
      onImageUpload,
      onFileUpload,
      onFileLimitExceeded,
    ],
  );

  /** Draws the thread connector lines */
  const renderTreeConnector = () => {
    if (level === 0) return null;
    const leftPos = (level - 1) * 32 + 16;
    const avatarCenterHeight = 26;
    const parentAvatarBottom = -44;

    return (
      <div className="pointer-events-none absolute top-0 left-0 z-0 h-full">
        {/* Vertical line extending from parent to current reply */}
        <div
          className="bg-secondary-accent absolute"
          style={{
            left: `${leftPos}px`,
            top: `${parentAvatarBottom}px`,
            width: "2px",
            height: isLast
              ? `${avatarCenterHeight - parentAvatarBottom}px`
              : "100%",
          }}
        />
        {/* Horizontal line to current avatar */}
        <div
          className="bg-secondary-accent absolute"
          style={{
            left: `${leftPos}px`,
            top: `${avatarCenterHeight}px`,
            width: "16px",
            height: "2px",
          }}
        />
        {/* Arrow pointing to current avatar */}
        <div
          className="border-l-secondary-accent absolute h-0 w-0 border-t-4 border-b-4 border-l-4 border-t-transparent border-b-transparent"
          style={{
            left: `${leftPos + 16}px`,
            top: `${avatarCenterHeight - 3}px`,
          }}
        />
      </div>
    );
  };

  return (
    <div className="relative">
      {level > 0 && renderTreeConnector()}
      <div
        className="relative z-10 py-2"
        style={{
          marginLeft: level > 0 ? `${indentLevel + 12}px` : `${indentLevel}px`,
        }}
      >
        {memoizedCommentSection}
      </div>

      {visibleReplies.map((reply, idx) =>
        !isLoadingReplies ? (
          <CommentCard
            key={reply.commentId}
            {...reply}
            level={level + 1}
            isLast={idx === visibleReplies.length - 1}
            mentionSuggestions={mentionSuggestions}
            maxFileSizeInMB={maxFileSizeInMB}
            onReply={onReply}
            onEdit={onEdit}
            onDelete={onDelete}
            ariaLabels={ariaLabels}
            expandCollapseText={expandCollapseText}
            editorButtonLabels={editorButtonLabels}
            editorTexts={editorTexts}
            currentUserAvatarProps={currentUserAvatarProps}
            onReplyToggle={onReplyToggle}
            onReplyButtonClick={onReplyButtonClick}
            isLoadingReplies={reply.isLoadingReplies}
            onImageUpload={onImageUpload}
            onFileUpload={onFileUpload}
            onFileLimitExceeded={onFileLimitExceeded}
            isLoading={reply.isLoading}
          />
        ) : null,
      )}
      {isRootComment && showReplyEditor && (
        <ReplySection
          key={`reply-${commentId}-${activeReplyCommentId}`}
          replyContent={replyContentRef.current}
          activeReplyCommentId={activeReplyCommentId}
          currentUserAvatarProps={currentUserAvatarProps}
          editorTexts={editorTexts}
          editorButtonLabels={editorButtonLabels}
          mentionSuggestions={mentionSuggestions}
          isLoading={isLoading}
          onCancelReply={handleCancelReply}
          onSaveReply={handleSaveReply}
          setReplyContent={setReplyContent}
          onImageUpload={onImageUpload}
          onFileUpload={onFileUpload}
          onFileLimitExceeded={onFileLimitExceeded}
          maxFileSizeInMB={maxFileSizeInMB}
        />
      )}
      {replies.length > 1 && (
        <div className="body2 mt-1">
          <button
            onClick={toggleExpanded}
            className="text-primary-text hover:text-primary-accent-dark ml-[50px] flex cursor-pointer items-center gap-1 text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
            aria-label={isExpanded ? ariaLabels.collapse : ariaLabels.expand}
          >
            {isExpanded
              ? expandCollapseText.collapse
              : expandCollapseText.expand}
            <span
              className={`transition-transform duration-200 ${isExpanded ? "rotate-180" : ""}`}
            >
              <DropdownArrowIcon />
            </span>
          </button>
          {/* Show spinner if loading and expanded */}
          {isExpanded && isLoadingReplies && (
            <div className="flex justify-center py-2">
              <Spinner size={24} />
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default CommentCard;
