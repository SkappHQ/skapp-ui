import DOMPurify from "dompurify";
import React, { useState, MouseEvent, KeyboardEvent } from "react";
import { CloseIcon, EditIcon, TickIcon, TrashIcon } from "../../../icons";
import { Button, ButtonV2, Label } from "../../atoms";
import Accordion from "../../atoms/Accordion/Accordion";
import {
  RichTextEditor,
  RichTextEditorProps,
} from "../../organisms/RichTextEditor";
import { useImageLoadRetry } from "../../../hooks";
import { KebabMenu, KebabMenuProps } from "../KebabMenu";
import { UserChip } from "../UserChip";
import DashedTimer from "../../../icons/DashedTimer";
import CheckIconFill from "../../../icons/CheckIconFill";
import InputField, { InputFieldProps } from "../InputField/InputField";

/**
 * ApprovalCard component props
 * All text content should be provided by the consumer for proper localization and customization.
 * No hardcoded text or behaviors exist in the component.
 */
export interface ApprovalCardProps {
  /** Control the expanded state from outside the component */
  isExpanded?: boolean;

  /** Called when the expanded state changes */
  onExpandToggle?: (isExpanded: boolean) => void;
  /** User information for the approval card */
  user: {
    name?: string;
    avatar?: string;
    firstName?: string;
    lastName?: string;
    userStatus?: string;
    isPlaceholder?: boolean;
  };
  /** Date string for the approval */
  date: string;
  /** Role of the user */
  role: string;
  /** Approval status */
  status: "approved" | "pending" | "rejected";
  /** Optional kebab menu configuration */
  kebabMenuProps?: KebabMenuProps;
  /** Rich text editor configuration */
  textEditorProps?: RichTextEditorProps;

  /** Custom className to control the background color and other styling */
  className?: string;

  /** Background color for the entire card (header and expanded content) */
  backgroundColor?: string;

  /** Whether the card is hoverable (shows cursor pointer on hover) */
  isHoverable?: boolean;

  /**
   * When provided, approve/decline buttons will be shown instead of the status chip.
   * If not provided, the status chip will be shown according to the status prop.
   */
  showApprovalDeclineButtons?: {
    /** Handler for approve button click */
    onApprove: () => void;
    /** Handler for decline button click */
    onDecline: () => void;
    /** Text for the approve button (should be provided for localization) */
    approveText: string;
    /** Text for the decline button (should be provided for localization) */
    declineText: string;
    /** ARIA label for approve button (should be provided for accessibility) */
    approveAriaLabel: string;
    /** ARIA label for decline button (should be provided for accessibility) */
    declineAriaLabel: string;
    /** Configuration for the input field below approve/decline buttons */
    inputField?: {
      /** Placeholder text for the input field */
      placeholder?: string;
      /** Additional props for the InputField component */
      inputProps?: Omit<InputFieldProps, "onClick" | "onFocus">;
      /** Called when the input field is clicked/focused to open rich text editor */
      onInputClick?: () => void;
      /** Whether to show input field or rich text editor */
      showRichTextEditor?: boolean;
      /** Called when rich text editor should be shown */
      onShowRichTextEditor?: () => void;
      /** Called when rich text editor should be hidden */
      onHideRichTextEditor?: () => void;
      /** Text for the cancel button in rich text editor */
      cancelText?: string;
      /** Text for the save button in rich text editor */
      saveText?: string;
      /** Called when save button is clicked in rich text editor */
      onSave?: () => void;
      /** Called when cancel button is clicked in rich text editor */
      onCancel?: () => void;
    };
  };

  /**
   * Controls for the edit mode save/cancel actions
   * Both handlers and text must be provided by the consumer
   */
  cancelSaveButtons?: {
    /** Handler for cancel button click */
    onCancel?: () => void;
    /** Handler for save button click */
    onSave?: () => void;
    /** Text for the save button (should be provided for localization) */
    saveText: string;
    /** Text for the cancel button (should be provided for localization) */
    cancelText: string;
    /** ARIA label for save button (should be provided for accessibility) */
    saveAriaLabel: string;
    /** ARIA label for cancel button (should be provided for accessibility) */
    cancelAriaLabel: string;
  };

  /**
   * Controls for the remarks view and edit functionality
   * All text content should be provided by the consumer
   */
  viewRemarks?: {
    /** Title text for the remarks section */
    title: string;
    /**
     * Whether to sanitize HTML content (recommended for security)
     * If true or undefined, content will be sanitized with DOMPurify
     * If false, raw HTML will be rendered (SECURITY RISK - only disable if you sanitize content elsewhere)
     */
    sanitize?: boolean;
    /** HTML content for the remarks */
    content: string;
    /** ARIA label for edit button */
    editAriaLabel: string;
    /** ARIA label for delete button */
    deleteAriaLabel: string;
    /** Callback when delete button is clicked - consumer handles confirmation */
    onDelete?: () => void;
    /** Whether to show the edit icon (default: true) */
    showEditIcon?: boolean;
    /** Whether to show the delete icon (default: true) */
    showDeleteIcon?: boolean;
  };
  /**
   * Custom labels for status values (for localization)
   * Should provide all possible status labels
   */
  statusLabels?: {
    /** Label text for approved status */
    approved: string;
    /** Label text for pending status */
    pending: string;
    /** Label text for rejected status */
    rejected: string;
  };

  /**
   * Custom role styling and positioning
   * Allows consistent alignment across different approval cards
   */
  roleConfig?: {
    /** Custom className for role container */
    className?: string;
    /** Whether to use fixed width for consistent alignment (default: false) */
    useFixedWidth?: boolean;
    /** Fixed width value when useFixedWidth is true (default: "120px") */
    fixedWidth?: string;
    /** Text alignment for role text */
    textAlign?: "left" | "center" | "right";
  };

  /**
   * User name and date display configuration
   * Controls consistent positioning and width constraints
   */
  userConfig?: {
    /** Maximum width for user name to prevent role displacement */
    maxWidth?: string;
    /** Whether to truncate long names with ellipsis (default: true) */
    truncate?: boolean;
    /** Custom className for user chip container */
    className?: string;
  };

  /**
   * Accessibility labels for various elements
   * Should be provided for complete accessibility support
   */
  a11yLabels?: {
    /** ARIA label for role information */
    roleLabel: string;
    /** ARIA label for status information */
    statusLabel: string;
    /** ARIA label for avatar */
    avatarLabel: string;
    /** ARIA label for date information */
    dateLabel: string;
    /** ARIA label for accordion */
    accordionLabel: string;
    /** Title for remarks section (overrides viewRemarks.title) */
    remarksTitle: string;
  };
}

interface ApprovalCardHeaderProps
  extends Omit<
    ApprovalCardProps,
    "viewRemarks" | "cancelSaveButtons" | "textEditorProps"
  > {
  kebabMenuProps?: KebabMenuProps;
  /** Called when the input field is clicked to open rich text editor */
  onInputFieldClick?: () => void;
  /** Whether to show the rich text editor for input field */
  shouldShowInputFieldRichTextEditor?: boolean;
}

const StatusChip = ({
  status,
  statusLabels,
}: {
  status: "approved" | "pending" | "rejected";
  statusLabels?: {
    approved?: string;
    pending?: string;
    rejected?: string;
  };
}) => {
  const statusColors = {
    approved: "bg-[#ECFCCB] text-[#166534]",
    pending: "bg-[#FEF3C7] text-[#78350F]",
    rejected: "bg-[#FEE2E2] text-[#B91C1C]",
  };

  const getStatusIcon = (): React.ReactNode => {
    if (status === "approved") {
      return <CheckIconFill width={12} height={12} className="mr-1" />;
    } else if (status === "rejected") {
      return <CloseIcon width={12} height={12} className="mr-1" />;
    }
    return <DashedTimer width={14} height={14} className="mr-1" />;
  };

  const getStatusText = (): string => {
    return statusLabels?.[status] || "";
  };

  return (
    <Label
      className={`rounded-full px-2 py-1 text-xs font-medium capitalize ${statusColors[status]} flex min-w-[90px] items-center justify-center whitespace-nowrap`}
      aria-label={statusLabels?.[status] || ""}
    >
      {getStatusIcon()}
      {getStatusText()}
    </Label>
  );
};

const ApprovalCardHeader: React.FC<ApprovalCardHeaderProps> = ({
  user,
  date,
  role,
  status,
  kebabMenuProps,
  showApprovalDeclineButtons,
  statusLabels,
  a11yLabels,
  onInputFieldClick,
  shouldShowInputFieldRichTextEditor,
  roleConfig,
  userConfig,
}: ApprovalCardHeaderProps) => {
  const handleApprovalActionsEvent = (e: MouseEvent | KeyboardEvent) =>
    e.stopPropagation();

  const getRoleContainerClass = () => {
    const baseClass =
      "text-muted-foreground rounded px-3 py-1 text-sm text-[var(--color-secondary-text)] overflow-hidden text-ellipsis whitespace-nowrap";

    if (roleConfig?.className) {
      return `${baseClass} ${roleConfig.className}`;
    }

    return baseClass;
  };

  const getUserContainerClass = () => {
    const baseClass = `flex-shrink-0 ${userConfig?.maxWidth || "max-w-[200px]"}`;
    const truncate = userConfig?.truncate !== false;
    let containerClass = baseClass;

    if (userConfig?.className) {
      containerClass += ` ${userConfig.className}`;
    }

    if (truncate) {
      containerClass += " overflow-hidden";
    }

    return containerClass;
  };

  return (
    <div className="flex w-full flex-col gap-3">
      <div className="flex w-full items-center gap-3">
        <div className="flex w-full items-center">
          <div
            className={getUserContainerClass()}
            style={{ width: userConfig?.maxWidth || "200px" }}
          >
            <UserChip
              avatarProps={{
                id: `${user.name}-avatar`,
                className: "h-10 w-10",
                src: user.avatar,
                alt: a11yLabels?.avatarLabel || user.name,
                isPlaceholder: user.isPlaceholder,
              }}
              primaryText={[user.name, user.userStatus]
                .filter(Boolean)
                .join(" ")}
              secondaryText={date}
              className={`${userConfig?.truncate !== false ? "overflow-hidden text-ellipsis whitespace-nowrap" : ""}`}
            />
          </div>
          <div
            className="flex items-center"
            style={{ width: roleConfig?.fixedWidth || "180px" }}
          >
            <div
              className={getRoleContainerClass()}
              style={{
                width: "100%",
                textAlign: roleConfig?.textAlign || "left",
              }}
              aria-label={
                a11yLabels?.roleLabel ? `${a11yLabels.roleLabel}: ${role}` : ""
              }
            >
              {role}
            </div>
          </div>

          <div className="flex flex-1 items-center justify-end">
            {showApprovalDeclineButtons ? (
              <div
                className="flex flex-wrap gap-2 sm:flex-nowrap"
                onClick={handleApprovalActionsEvent}
                onMouseDown={handleApprovalActionsEvent}
                onKeyDown={handleApprovalActionsEvent}
              >
                <ButtonV2
                  type="button"
                  onClick={showApprovalDeclineButtons.onDecline}
                  variant="tertiary"
                  size="sm"
                  icon={<CloseIcon />}
                  aria-label={showApprovalDeclineButtons.declineAriaLabel}
                >
                  {showApprovalDeclineButtons.declineText}
                </ButtonV2>
                <ButtonV2
                  type="button"
                  onClick={showApprovalDeclineButtons.onApprove}
                  variant="secondary"
                  size="sm"
                  icon={<TickIcon />}
                  aria-label={showApprovalDeclineButtons.approveAriaLabel}
                >
                  {showApprovalDeclineButtons.approveText}
                </ButtonV2>
              </div>
            ) : (
              <StatusChip status={status} statusLabels={statusLabels} />
            )}
          </div>
        </div>
        {kebabMenuProps && (
          <div
            onClick={(e: MouseEvent) => {
              e.stopPropagation();
              e.preventDefault();
            }}
            onMouseDown={(e: MouseEvent) => e.stopPropagation()}
            onKeyDown={(e: KeyboardEvent) => e.stopPropagation()}
          >
            <KebabMenu {...kebabMenuProps} />
          </div>
        )}
      </div>

      {/* Input field below approve/decline buttons */}
      {showApprovalDeclineButtons?.inputField &&
        !shouldShowInputFieldRichTextEditor && (
          <div className="w-full">
            <InputField
              placeholder={showApprovalDeclineButtons.inputField.placeholder}
              {...showApprovalDeclineButtons.inputField.inputProps}
              onClick={(e) => {
                e.stopPropagation();
                if (showApprovalDeclineButtons.inputField?.onInputClick) {
                  showApprovalDeclineButtons.inputField.onInputClick();
                }
                if (onInputFieldClick) {
                  onInputFieldClick();
                }
              }}
              onFocus={(e) => {
                e.stopPropagation();
                if (showApprovalDeclineButtons.inputField?.onInputClick) {
                  showApprovalDeclineButtons.inputField.onInputClick();
                }
                if (onInputFieldClick) {
                  onInputFieldClick();
                }
              }}
              className="w-full"
            />
          </div>
        )}
    </div>
  );
};

const ApprovalCard: React.FC<ApprovalCardProps> = ({
  user,
  date,
  role,
  status,
  kebabMenuProps,
  viewRemarks,
  showApprovalDeclineButtons,
  textEditorProps = {
    setContent: (_content: string): void => {},
    onImageUpload: async (_file: File): Promise<string> => {
      return Promise.reject(new Error("Image upload not implemented"));
    },
    onFileUpload: async (_file: File): Promise<string> => {
      return Promise.reject(new Error("File upload not implemented"));
    },
    showToolbar: true,
    editable: true,
  },
  cancelSaveButtons,
  statusLabels,
  a11yLabels,
  isExpanded: controlledIsExpanded,
  onExpandToggle,
  className = "",
  backgroundColor = "bg-white",
  isHoverable = true,
  roleConfig,
  userConfig,
}) => {
  const [internalIsExpanded, setInternalIsExpanded] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const [showInputFieldRichTextEditor, setShowInputFieldRichTextEditor] =
    useState(false);
  const [editorContent, setEditorContent] = useState("");
  const remarksContentRef = useImageLoadRetry<HTMLDivElement>();

  const isExpanded =
    controlledIsExpanded !== undefined
      ? controlledIsExpanded
      : internalIsExpanded;

  const handleInputFieldClick = () => {
    if (!isExpanded) {
      if (controlledIsExpanded === undefined) {
        setInternalIsExpanded(true);
      }
      if (onExpandToggle) {
        onExpandToggle(true);
      }
    }

    if (showApprovalDeclineButtons?.inputField?.onShowRichTextEditor) {
      showApprovalDeclineButtons.inputField.onShowRichTextEditor();
    }
    if (
      showApprovalDeclineButtons?.inputField?.showRichTextEditor === undefined
    ) {
      setShowInputFieldRichTextEditor(true);
    }
    if (showApprovalDeclineButtons?.inputField?.onInputClick) {
      showApprovalDeclineButtons.inputField.onInputClick();
    }
  };

  const handleInputFieldCancel = () => {
    if (showApprovalDeclineButtons?.inputField?.onHideRichTextEditor) {
      showApprovalDeclineButtons.inputField.onHideRichTextEditor();
    }
    if (
      showApprovalDeclineButtons?.inputField?.showRichTextEditor === undefined
    ) {
      setShowInputFieldRichTextEditor(false);
    }
  };

  const shouldShowInputFieldRichTextEditor =
    showApprovalDeclineButtons?.inputField?.showRichTextEditor !== undefined
      ? showApprovalDeclineButtons.inputField.showRichTextEditor
      : showInputFieldRichTextEditor;

  const cursorClass = !isHoverable
    ? "!cursor-default [&>*]:!cursor-default [&_button]:!cursor-default [&_.group]:!cursor-default [&_.group:hover]:!cursor-default"
    : "";

  return (
    <div
      className={`w-full ${backgroundColor} ${className} ${cursorClass}`}
      style={{
        cursor: isHoverable ? "pointer" : "default",
      }}
      onKeyDown={(e) => {
        if (
          (isEditMode || shouldShowInputFieldRichTextEditor) &&
          (e.key === " " || e.key === "Enter")
        ) {
          e.stopPropagation();
          return;
        }
      }}
    >
      <Accordion
        style={{
          fontFamily: "var(--font-family-sans)",
          overflow: "visible",
          cursor: isHoverable ? "pointer" : "default",
          backgroundColor: "inherit",
        }}
        className={`w-full ${backgroundColor} ${cursorClass}`}
        onExpandChange={(expanded: boolean) => {
          setInternalIsExpanded(expanded);
          if (onExpandToggle) {
            onExpandToggle(expanded);
          }
        }}
        open={controlledIsExpanded !== undefined ? isExpanded : undefined}
        defaultOpen={controlledIsExpanded === undefined ? false : undefined}
        expandIcon={{ show: false }}
        aria-label={a11yLabels?.accordionLabel || ""}
        accordionHeader={
          <ApprovalCardHeader
            user={user}
            date={date}
            role={role}
            status={status}
            kebabMenuProps={kebabMenuProps}
            showApprovalDeclineButtons={showApprovalDeclineButtons}
            statusLabels={statusLabels}
            a11yLabels={a11yLabels}
            onInputFieldClick={handleInputFieldClick}
            shouldShowInputFieldRichTextEditor={
              shouldShowInputFieldRichTextEditor
            }
            className={className}
            isHoverable={isHoverable}
            roleConfig={roleConfig}
            userConfig={userConfig}
          />
        }
        expandedContainer={
          <div
            className={`relative w-full min-w-[300px] ${backgroundColor} ${isExpanded ? "" : ""}`}
          >
            {/* Rich Text Editor for input field comments */}
            {shouldShowInputFieldRichTextEditor &&
              showApprovalDeclineButtons?.inputField && (
                <div
                  className="mb-4 w-full"
                  onClick={(e) => e.stopPropagation()}
                  onKeyDown={(e) => {
                    e.stopPropagation();

                    if (
                      e.key === "Enter" ||
                      e.key === " " ||
                      e.key === "Backspace" ||
                      e.key === "Delete"
                    ) {
                      return;
                    }
                  }}
                  onKeyUp={(e) => e.stopPropagation()}
                  onKeyPress={(e) => e.stopPropagation()}
                >
                  <RichTextEditor
                    {...textEditorProps}
                    setContent={(html: string) => {
                      setEditorContent(html);
                      if (textEditorProps?.setContent) {
                        textEditorProps.setContent(html);
                      }
                    }}
                    onImageUpload={
                      textEditorProps?.onImageUpload ||
                      (async () => Promise.resolve(""))
                    }
                    onFileUpload={
                      textEditorProps?.onFileUpload ||
                      (async () => Promise.resolve(""))
                    }
                    initialContent=""
                    className="w-full"
                    minHeight="150px"
                    placeholder={
                      showApprovalDeclineButtons.inputField.placeholder
                    }
                  />
                  <div className="mt-2 flex justify-end gap-2">
                    <Button
                      onClick={(e) => {
                        e.stopPropagation();
                        if (showApprovalDeclineButtons.inputField?.onCancel) {
                          showApprovalDeclineButtons.inputField.onCancel();
                        }
                        if (handleInputFieldCancel) {
                          handleInputFieldCancel();
                        }
                        if (cancelSaveButtons?.onCancel) {
                          cancelSaveButtons.onCancel();
                        }
                      }}
                      variant="tertiary"
                      className="text-xs"
                      aria-label={cancelSaveButtons?.cancelAriaLabel}
                    >
                      {cancelSaveButtons?.cancelText}
                    </Button>
                    <Button
                      onClick={(e) => {
                        e.stopPropagation();
                        const hasContent = editorContent.trim().length > 0;

                        if (showApprovalDeclineButtons.inputField?.onSave) {
                          showApprovalDeclineButtons.inputField.onSave();
                        }
                        if (cancelSaveButtons?.onSave) {
                          cancelSaveButtons.onSave();
                        }

                        if (!hasContent) {
                          return;
                        }
                        if (handleInputFieldCancel) {
                          handleInputFieldCancel();
                        }
                      }}
                      className="text-xs"
                      aria-label={cancelSaveButtons?.saveAriaLabel}
                    >
                      {cancelSaveButtons?.saveText}
                    </Button>
                  </div>
                </div>
              )}

            {!shouldShowInputFieldRichTextEditor && viewRemarks && (
              <>
                {isEditMode ? (
                  <div
                    onKeyDown={(e) => {
                      e.stopPropagation();
                      if (
                        e.key === "Enter" ||
                        e.key === " " ||
                        e.key === "Backspace" ||
                        e.key === "Delete"
                      ) {
                        return;
                      }
                    }}
                    onKeyUp={(e) => e.stopPropagation()}
                    onKeyPress={(e) => e.stopPropagation()}
                    onClick={(e) => e.stopPropagation()}
                  >
                    <RichTextEditor
                      {...textEditorProps}
                      setContent={(html: string) => {
                        setEditorContent(html);
                        if (textEditorProps?.setContent) {
                          textEditorProps.setContent(html);
                        }
                      }}
                      initialContent={viewRemarks.content}
                      className="mt-2 w-full"
                      minHeight="150px"
                    />
                    <div className="mt-2 flex justify-end gap-2">
                      <Button
                        onClick={(e) => {
                          e.stopPropagation();
                          setIsEditMode(false);
                          if (cancelSaveButtons?.onCancel) {
                            cancelSaveButtons.onCancel();
                          }
                        }}
                        variant="tertiary"
                        className="text-xs"
                        aria-label={cancelSaveButtons?.cancelAriaLabel}
                      >
                        {cancelSaveButtons?.cancelText}
                      </Button>
                      <Button
                        onClick={(e) => {
                          e.stopPropagation();
                          setIsEditMode(false);
                          if (cancelSaveButtons?.onSave) {
                            cancelSaveButtons.onSave();
                          }
                        }}
                        className="text-xs"
                        aria-label={cancelSaveButtons?.saveAriaLabel}
                      >
                        {cancelSaveButtons?.saveText}
                      </Button>
                    </div>
                  </div>
                ) : (
                  <div className="mt-2 w-full text-sm">
                    <div className="flex w-full justify-between text-sm font-medium">
                      {a11yLabels?.remarksTitle || viewRemarks.title}
                      <span className="flex gap-3">
                        {viewRemarks.showEditIcon !== false && (
                          <span
                            className="cursor-pointer"
                            onClick={(e: MouseEvent) => {
                              e.stopPropagation();
                              setIsEditMode(true);
                            }}
                            aria-label={viewRemarks.editAriaLabel || ""}
                            role="button"
                            tabIndex={0}
                            onKeyDown={(e: KeyboardEvent) => {
                              if (e.key === "Enter" || e.key === " ") {
                                e.preventDefault();
                                e.stopPropagation();
                                setIsEditMode(true);
                              }
                            }}
                          >
                            <EditIcon width={16} height={16} />
                          </span>
                        )}
                        {viewRemarks.showDeleteIcon !== false && (
                          <span
                            className="cursor-pointer"
                            onClick={(e: MouseEvent) => {
                              e.stopPropagation();
                              setEditorContent("");
                              if (viewRemarks.onDelete) {
                                viewRemarks.onDelete();
                              }

                              if (showApprovalDeclineButtons?.inputField) {
                                if (
                                  showApprovalDeclineButtons.inputField
                                    .onShowRichTextEditor
                                ) {
                                  showApprovalDeclineButtons.inputField.onShowRichTextEditor();
                                } else {
                                  setShowInputFieldRichTextEditor(true);
                                }
                              }
                            }}
                            aria-label={viewRemarks.deleteAriaLabel || ""}
                            role="button"
                            tabIndex={0}
                            onKeyDown={(e: KeyboardEvent) => {
                              if (e.key === "Enter" || e.key === " ") {
                                e.preventDefault();
                                e.stopPropagation();
                                setEditorContent("");
                                if (viewRemarks.onDelete) {
                                  viewRemarks.onDelete();
                                }
                                if (showApprovalDeclineButtons?.inputField) {
                                  if (
                                    showApprovalDeclineButtons.inputField
                                      .onShowRichTextEditor
                                  ) {
                                    showApprovalDeclineButtons.inputField.onShowRichTextEditor();
                                  } else {
                                    setShowInputFieldRichTextEditor(true);
                                  }
                                }
                              }
                            }}
                          >
                            <TrashIcon />
                          </span>
                        )}
                      </span>
                    </div>
                    <div
                      ref={remarksContentRef}
                      className="mt-2 w-full overflow-hidden"
                      dangerouslySetInnerHTML={{
                        __html:
                          viewRemarks.sanitize !== false
                            ? DOMPurify.sanitize(viewRemarks.content)
                            : viewRemarks.content,
                      }}
                    />
                  </div>
                )}
              </>
            )}
          </div>
        }
      />
    </div>
  );
};

export default ApprovalCard;
