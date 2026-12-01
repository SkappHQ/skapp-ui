import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import CommentCard, { CommentCardProps } from "./CommentCard";
import { storyAvatars } from "../../../assets/stories";

// Sample image upload handler for stories
const sampleImageUpload = async (file: File): Promise<string> => {
  // Simulate upload delay
  await new Promise((resolve) => setTimeout(resolve, 1500));
  // Return a mock URL or create object URL for preview
  return URL.createObjectURL(file);
};

// Sample file upload handler for stories (supports all file types including videos)
const sampleFileUpload = async (file: File): Promise<string> => {
  // Simulate upload delay
  await new Promise((resolve) => setTimeout(resolve, 2000));
  // Return a mock URL or create object URL for preview
  return URL.createObjectURL(file);
};

// Sample file limit exceeded handler
const sampleFileLimitExceeded = (file: File, maxSizeInMB: number) => {
  alert(
    `File "${file.name}" exceeds the maximum size of ${maxSizeInMB}MB. File size: ${(file.size / (1024 * 1024)).toFixed(2)}MB`,
  );
};

const meta: Meta<typeof CommentCard> = {
  title: "Components/Molecules/CommentCard",
  component: CommentCard,
  parameters: {
    docs: {
      description: {
        component:
          "A single comment component displaying user avatar, name, date, text, and action buttons (reply, edit, delete). Supports flat reply structure where all replies appear as direct children of the root comment, with mentions for threaded discussions.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    avatarProps: {
      control: { type: "object" },
      description: "Props to pass to the internal Avatar component.",
    },
    timestamp: {
      control: "text",
      description: "Date when the comment was posted",
    },
    content: {
      control: "text",
      description: "The main content of the comment",
    },
    replies: {
      control: "object",
      description: "Array of replies to this comment (flat structure)",
    },
    activeReplyCommentId: {
      control: "text",
      description: "ID of the comment currently being replied to",
    },
    onReply: {
      action: "reply-clicked",
      description: "Handler called when a reply is submitted",
    },
    onEdit: {
      action: "edit-clicked",
      description: "Handler called when the edit button is clicked",
    },
    onDelete: {
      action: "delete-clicked",
      description: "Handler called when the delete button is clicked",
    },
    onReplyButtonClick: {
      action: "reply-button-clicked",
      description: "Handler called when the reply button is clicked",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

const defaultEditorTexts = {
  addLink: "Add Link",
  attach: "Attach",
  bold: "Bold",
  bulletList: "Bullet List",
  codeBlock: "Code Block",
  colorPickerAriaLabel: "Color picker",
  fontColor: "Font Color",
  image: "Image",
  inlineCode: "Inline Code",
  insertTable: "Insert Table",
  italic: "Italic",
  linkDialog: {
    addButton: "Add Link",
    cancelButton: "Cancel",
    linkTextLabel: "Link Text (Optional)",
    linkTextPlaceholder: "Link display text",
    updateButton: "Update Link",
    urlLabel: "URL",
    urlPlaceholder: "https://example.com",
  },
  mention: "Mention",
  orderedList: "Ordered List",
  removeLink: "Remove Link",
  strikethrough: "Strikethrough",
  taskList: "Task List",
  underline: "Underline",
};

const defaultExpandCollapseText = {
  expand: "View Replies",
  collapse: "Hide Replies",
};

const defaultEditorButtonLabels = {
  cancel: "Cancel",
  comment: "Comment",
};

const defaultActionButtonLabels = {
  reply: "Reply",
  edit: "Edit",
  delete: "Delete",
};

const currentUserAvatarProps = {
  id: "current-user",
  src: storyAvatars[6],
  alt: "Current User",
  firstName: "Sarah",
  lastName: "Wilson",
  size: "sm" as const,
};

export const Default: Story = {
  args: {
    commentId: "1",
    avatarProps: {
      id: "1",
      src: storyAvatars[7],
      alt: "Lily Baker",
      firstName: "Lily",
      lastName: "Baker",
      size: "sm",
    },
    timestamp: "19th Jan 2022",
    content:
      "This is a sample comment to demonstrate the default appearance of the component.",
    ariaLabels: {
      reply: "Reply to comment",
      edit: "Edit comment",
      delete: "Delete comment",
      expand: "Expand replies",
      collapse: "Collapse replies",
      card: "Comment card",
      labelledby: "comment-header",
    },
    editorTexts: defaultEditorTexts,
    expandCollapseText: defaultExpandCollapseText,
    editorButtonLabels: defaultEditorButtonLabels,
    currentUserAvatarProps,
    actionButtonLabels: defaultActionButtonLabels,
    maxFileSizeInMB: 10,
    onImageUpload: sampleImageUpload,
    onFileUpload: sampleFileUpload,
    onFileLimitExceeded: sampleFileLimitExceeded,
    onReplyButtonClick: (commentId: string) =>
      alert(`Reply button clicked for comment ${commentId}`),
    onReplyToggle: (show: boolean) =>
      console.log(`Reply editor visibility: ${show}`),
    onReply: (commentId: string, replyContent: string) =>
      alert(`Reply submitted for ${commentId}: ${replyContent}`),
  },
};

export const WithLongText: Story = {
  args: {
    ...Default.args,
    content:
      "This is a longer comment to demonstrate how the component handles multi-line text. The layout adapts and maintains consistent spacing for readability.",
    actionButtonLabels: defaultActionButtonLabels,
  },
};

export const WithFlatReplies: Story = {
  args: {
    ...Default.args,
    commentId: "3",
    replies: [
      {
        commentId: "3-1",
        avatarProps: {
          id: "3-1",
          src: storyAvatars[0],
          alt: "Joshua Carter",
          firstName: "Joshua",
          lastName: "Carter",
          size: "sm",
        },
        timestamp: "19th Jan 2022",
        content: "This is a direct reply to the main comment.",
        replies: [],
        ariaLabels: Default.args?.ariaLabels,
        editorTexts: defaultEditorTexts,
        expandCollapseText: defaultExpandCollapseText,
        editorButtonLabels: defaultEditorButtonLabels,
        currentUserAvatarProps,
        actionButtonLabels: defaultActionButtonLabels,
        isLast: false,
        onImageUpload: sampleImageUpload,
        onFileUpload: sampleFileUpload,
        onFileLimitExceeded: sampleFileLimitExceeded,
      },
      {
        commentId: "3-2",
        avatarProps: {
          id: "3-2",
          src: storyAvatars[1],
          alt: "Emma Thompson",
          firstName: "Emma",
          lastName: "Thompson",
          size: "sm",
        },
        timestamp: "20th Jan 2022",
        content:
          "@Joshua Carter I'm replying to Joshua's comment, but this appears as a direct reply to the root.",
        replies: [],
        ariaLabels: Default.args?.ariaLabels,
        editorTexts: defaultEditorTexts,
        expandCollapseText: defaultExpandCollapseText,
        editorButtonLabels: defaultEditorButtonLabels,
        currentUserAvatarProps,
        actionButtonLabels: defaultActionButtonLabels,
        isLast: false,
        onImageUpload: sampleImageUpload,
        onFileUpload: sampleFileUpload,
        onFileLimitExceeded: sampleFileLimitExceeded,
      },
      {
        commentId: "3-3",
        avatarProps: {
          id: "3-3",
          src: storyAvatars[2],
          alt: "Raj Patel",
          firstName: "Raj",
          lastName: "Patel",
          size: "sm",
        },
        timestamp: "21st Jan 2022",
        content:
          "@Emma Thompson This appears to reply to Emma, but it's also a direct reply to the root comment.",
        replies: [],
        ariaLabels: Default.args?.ariaLabels,
        editorTexts: defaultEditorTexts,
        expandCollapseText: defaultExpandCollapseText,
        editorButtonLabels: defaultEditorButtonLabels,
        currentUserAvatarProps,
        actionButtonLabels: defaultActionButtonLabels,
        isLast: true,
        onImageUpload: sampleImageUpload,
        onFileUpload: sampleFileUpload,
        onFileLimitExceeded: sampleFileLimitExceeded,
      },
    ] as CommentCardProps[],
    actionButtonLabels: defaultActionButtonLabels,
  },
};

export const Interactive: Story = {
  render: (args) => {
    const [content, setContent] = React.useState(args.content);
    const [replies, setReplies] = React.useState<CommentCardProps[]>(
      args.replies || [],
    );
    const [showReplyEditor, setShowReplyEditor] = React.useState(false);
    const [activeReplyCommentId, setActiveReplyCommentId] = React.useState<
      string | undefined
    >();

    const handleReplyButtonClick = (commentId: string) => {
      setActiveReplyCommentId(commentId);
      setShowReplyEditor(true);
    };

    const handleReplyToggle = (show: boolean) => {
      setShowReplyEditor(show);
      if (!show) setActiveReplyCommentId(undefined);
    };

    const handleReply = (commentId: string, replyContent: string) => {
      const newReply: CommentCardProps = {
        commentId: `reply-${Date.now()}`,
        avatarProps: currentUserAvatarProps,
        timestamp: "Just now",
        content: replyContent,
        replies: [],
        ariaLabels: args.ariaLabels,
        editorTexts: args.editorTexts,
        expandCollapseText: args.expandCollapseText,
        actionButtonLabels: defaultActionButtonLabels,
        editorButtonLabels: args.editorButtonLabels,
        currentUserAvatarProps,
        isLast: true,
        maxFileSizeInMB: 10,
        onImageUpload: sampleImageUpload,
        onFileUpload: sampleFileUpload,
        onFileLimitExceeded: sampleFileLimitExceeded,
      };

      setReplies((prev) => {
        // mark previous last as not-last
        if (prev.length > 0) prev[prev.length - 1].isLast = false;
        return [...prev, newReply];
      });

      setShowReplyEditor(false);
      setActiveReplyCommentId(undefined);
    };

    const handleEdit = (commentId: string, editedContent: string) => {
      if (commentId === args.commentId) setContent(editedContent);
      else
        setReplies((prev) =>
          prev.map((r) =>
            r.commentId === commentId ? { ...r, content: editedContent } : r,
          ),
        );
    };

    const handleDelete = (commentId: string) => {
      setReplies((prev) => {
        const filtered = prev.filter((r) => r.commentId !== commentId);
        if (filtered.length > 0) filtered[filtered.length - 1].isLast = true;
        return filtered;
      });
    };

    const repliesWithHandlers = replies.map((reply, idx) => ({
      ...reply,
      currentUserAvatarProps,
      activeReplyCommentId,
      showReplyEditor: false,
      onReply: handleReply,
      onEdit: handleEdit,
      onDelete: handleDelete,
      onReplyButtonClick: handleReplyButtonClick,
      onReplyToggle: handleReplyToggle,
      onImageUpload: sampleImageUpload,
      onFileUpload: sampleFileUpload,
      onFileLimitExceeded: sampleFileLimitExceeded,
      isLast: idx === replies.length - 1,
    }));

    return (
      <CommentCard
        {...args}
        content={content}
        replies={repliesWithHandlers}
        onEdit={handleEdit}
        onDelete={handleDelete}
        onReply={handleReply}
        showReplyEditor={showReplyEditor}
        activeReplyCommentId={activeReplyCommentId}
        onReplyToggle={handleReplyToggle}
        onReplyButtonClick={handleReplyButtonClick}
        currentUserAvatarProps={currentUserAvatarProps}
        actionButtonLabels={
          args.actionButtonLabels || defaultActionButtonLabels
        }
      />
    );
  },
  args: {
    ...Default.args,
    commentId: "4",
    replies: [],
    actionButtonLabels: defaultActionButtonLabels,
  },
};

export const WithLoadingReplies: Story = {
  render: (args) => {
    return (
      <div style={{ width: 700 }}>
        <CommentCard
          {...args}
          actionButtonLabels={
            args.actionButtonLabels || defaultActionButtonLabels
          }
        />
      </div>
    );
  },
  args: {
    ...Default.args,
    commentId: "loading-example",
    replies: [
      {
        commentId: "loading-1",
        avatarProps: {
          id: "loading-1",
          src: storyAvatars[0],
          alt: "Joshua Carter",
          firstName: "Joshua",
          lastName: "Carter",
          size: "sm",
        },
        timestamp: "19th Jan 2022",
        content: "This is a reply that will show loading state.",
        replies: [],
        ariaLabels: Default.args?.ariaLabels,
        editorTexts: defaultEditorTexts,
        expandCollapseText: defaultExpandCollapseText,
        editorButtonLabels: defaultEditorButtonLabels,
        currentUserAvatarProps,
        actionButtonLabels: defaultActionButtonLabels,
        isLast: false,
        onImageUpload: sampleImageUpload,
        onFileUpload: sampleFileUpload,
        onFileLimitExceeded: sampleFileLimitExceeded,
      },
      {
        commentId: "loading-2",
        avatarProps: {
          id: "loading-2",
          src: storyAvatars[1],
          alt: "Emma Thompson",
          firstName: "Emma",
          lastName: "Thompson",
          size: "sm",
        },
        timestamp: "20th Jan 2022",
        content: "Another reply to demonstrate loading.",
        replies: [],
        ariaLabels: Default.args?.ariaLabels,
        editorTexts: defaultEditorTexts,
        expandCollapseText: defaultExpandCollapseText,
        editorButtonLabels: defaultEditorButtonLabels,
        currentUserAvatarProps,
        actionButtonLabels: defaultActionButtonLabels,
        isLast: true,
        onImageUpload: sampleImageUpload,
        onFileUpload: sampleFileUpload,
        onFileLimitExceeded: sampleFileLimitExceeded,
      } as CommentCardProps,
    ],
    isLoadingReplies: true,
    actionButtonLabels: defaultActionButtonLabels,
  },
};

export const DeletedParentWithReplies: Story = {
  args: {
    ...Default.args,
    commentId: "deleted-parent",
    isDeleted: true,
    content: "This comment has been deleted",
    replies: [
      {
        commentId: "reply-1",
        avatarProps: {
          id: "reply-1",
          src: storyAvatars[0],
          alt: "Joshua Carter",
          firstName: "Joshua",
          lastName: "Carter",
          size: "sm",
        },
        timestamp: "19th Jan 2022",
        content:
          "This is a reply to the deleted comment. The reply still shows normally.",
        replies: [],
        ariaLabels: Default.args?.ariaLabels,
        editorTexts: defaultEditorTexts,
        expandCollapseText: defaultExpandCollapseText,
        editorButtonLabels: defaultEditorButtonLabels,
        currentUserAvatarProps,
        actionButtonLabels: defaultActionButtonLabels,
        isDeleted: false,
        isLast: false,
        onImageUpload: sampleImageUpload,
        onFileUpload: sampleFileUpload,
        onFileLimitExceeded: sampleFileLimitExceeded,
      },
      {
        commentId: "reply-2",
        avatarProps: {
          id: "reply-2",
          src: storyAvatars[1],
          alt: "Emma Thompson",
          firstName: "Emma",
          lastName: "Thompson",
          size: "sm",
        },
        timestamp: "20th Jan 2022",
        content:
          "Another reply to the deleted comment. Replies remain visible even when the parent is deleted.",
        replies: [],
        ariaLabels: Default.args?.ariaLabels,
        editorTexts: defaultEditorTexts,
        expandCollapseText: defaultExpandCollapseText,
        editorButtonLabels: defaultEditorButtonLabels,
        currentUserAvatarProps,
        actionButtonLabels: defaultActionButtonLabels,
        isDeleted: false,
        isLast: true,
        onImageUpload: sampleImageUpload,
        onFileUpload: sampleFileUpload,
        onFileLimitExceeded: sampleFileLimitExceeded,
      } as CommentCardProps,
    ],
    actionButtonLabels: defaultActionButtonLabels,
  },
};

export const DeletedParentWithActiveReplies: Story = {
  args: {
    ...Default.args,
    commentId: "deleted-parent",
    content: "This parent comment has been deleted",
    isDeleted: true,
    replies: [
      {
        commentId: "active-reply-1",
        content:
          "This is an active reply to the deleted comment. You can still see who posted it and when.",
        avatarProps: {
          id: "reply-user-1",
          src: storyAvatars[0],
          alt: "Joshua Carter",
          firstName: "Joshua",
          lastName: "Carter",
          size: "sm",
        },
        timestamp: "19th Jan 2022",
        isDeleted: false,
        replies: [],
        ariaLabels: Default.args?.ariaLabels,
        editorTexts: defaultEditorTexts,
        expandCollapseText: defaultExpandCollapseText,
        editorButtonLabels: defaultEditorButtonLabels,
        currentUserAvatarProps,
        actionButtonLabels: defaultActionButtonLabels,
        onImageUpload: async () => "",
        onFileUpload: async () => "",
      } as CommentCardProps,
      {
        commentId: "deleted-reply-1",
        content: "This reply has been deleted",
        avatarProps: {
          id: "reply-user-2",
          src: storyAvatars[3],
          alt: "Emma Wilson",
          firstName: "Emma",
          lastName: "Wilson",
          size: "sm",
        },
        timestamp: "19th Jan 2022",
        isDeleted: true,
        replies: [],
        ariaLabels: Default.args?.ariaLabels,
        editorTexts: defaultEditorTexts,
        expandCollapseText: defaultExpandCollapseText,
        editorButtonLabels: defaultEditorButtonLabels,
        currentUserAvatarProps,
        actionButtonLabels: defaultActionButtonLabels,
        onImageUpload: async () => "",
        onFileUpload: async () => "",
      } as CommentCardProps,
      {
        commentId: "active-reply-2",
        content:
          "Another active reply in the thread. Notice how deleted replies still show user info but deleted parent doesn't.",
        avatarProps: currentUserAvatarProps,
        timestamp: "20th Jan 2022",
        isDeleted: false,
        replies: [],
        ariaLabels: Default.args?.ariaLabels,
        editorTexts: defaultEditorTexts,
        expandCollapseText: defaultExpandCollapseText,
        editorButtonLabels: defaultEditorButtonLabels,
        currentUserAvatarProps,
        actionButtonLabels: defaultActionButtonLabels,
        onImageUpload: async () => "",
        onFileUpload: async () => "",
      } as CommentCardProps,
    ],
  },
  parameters: {
    docs: {
      description: {
        story:
          "Demonstrates the proper behavior when a parent comment is deleted but has active replies. The parent comment hides user information while replies maintain their context.",
      },
    },
  },
};

export const WithReplyEditor: Story = {
  render: (args) => {
    const [showReplyEditor, setShowReplyEditor] = React.useState(true);
    const [activeReplyCommentId, setActiveReplyCommentId] = React.useState<
      string | undefined
    >("reply-enabled-comment");

    const handleReplyButtonClick = (commentId: string) => {
      setActiveReplyCommentId(commentId);
      setShowReplyEditor(true);
    };

    const handleReplyToggle = (show: boolean) => {
      setShowReplyEditor(show);
      if (!show) setActiveReplyCommentId(undefined);
    };

    const handleReply = (commentId: string, replyContent: string) => {
      alert(`Reply submitted for comment ${commentId}: ${replyContent}`);
      setShowReplyEditor(false);
      setActiveReplyCommentId(undefined);
    };

    return (
      <CommentCard
        {...args}
        showReplyEditor={showReplyEditor}
        activeReplyCommentId={activeReplyCommentId}
        onReply={handleReply}
        onReplyButtonClick={handleReplyButtonClick}
        onReplyToggle={handleReplyToggle}
      />
    );
  },
  args: {
    ...Default.args,
    commentId: "reply-enabled-comment",
    content:
      "Click the Reply button below to see the reply editor. You can write your reply using the rich text editor.",
    replies: [],
    actionButtonLabels: defaultActionButtonLabels,
  },
  parameters: {
    docs: {
      description: {
        story:
          "Demonstrates the reply editor functionality. Click the Reply button to open the editor and write a reply to this comment.",
      },
    },
  },
};

export const WithVideoContent: Story = {
  render: (args) => {
    const [showReplyEditor, setShowReplyEditor] = React.useState(false);
    const [activeReplyCommentId, setActiveReplyCommentId] = React.useState<
      string | undefined
    >();

    const handleReplyButtonClick = (commentId: string) => {
      setActiveReplyCommentId(commentId);
      setShowReplyEditor(true);
    };

    const handleReplyToggle = (show: boolean) => {
      setShowReplyEditor(show);
      if (!show) setActiveReplyCommentId(undefined);
    };

    const handleReply = (commentId: string, replyContent: string) => {
      alert(`Reply submitted for comment ${commentId}: ${replyContent}`);
      setShowReplyEditor(false);
      setActiveReplyCommentId(undefined);
    };

    return (
      <CommentCard
        {...args}
        showReplyEditor={showReplyEditor}
        activeReplyCommentId={activeReplyCommentId}
        onReply={handleReply}
        onReplyButtonClick={handleReplyButtonClick}
        onReplyToggle={handleReplyToggle}
      />
    );
  },
  args: {
    ...Default.args,
    commentId: "video-comment",
    content:
      '<p>Check out this video from our project demo:</p><div data-type="simple-video" style="margin: 8px 0; max-width: 100%;"><video controls preload="metadata" style="max-width: 100%; height: auto; border-radius: 8px; border: 1px solid #E5E7EB; display: block;"><source src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4" type="video/mp4">Your browser does not support the video tag.</video></div><p>The video should remain stable and not reload when you type in the reply field below. Click Reply to test!</p>',
    replies: [],
    actionButtonLabels: defaultActionButtonLabels,
  },
  parameters: {
    docs: {
      description: {
        story:
          "Demonstrates that embedded videos display correctly and do not reload when typing in the reply field. The CommentSection component is memoized and DOMPurify is configured to allow video tags and attributes, preventing unnecessary re-renders when the reply content changes.",
      },
    },
  },
};

export const WithMultipleMediaTypes: Story = {
  render: (args) => {
    const [showReplyEditor, setShowReplyEditor] = React.useState(false);
    const [activeReplyCommentId, setActiveReplyCommentId] = React.useState<
      string | undefined
    >();

    const handleReplyButtonClick = (commentId: string) => {
      setActiveReplyCommentId(commentId);
      setShowReplyEditor(true);
    };

    const handleReplyToggle = (show: boolean) => {
      setShowReplyEditor(show);
      if (!show) setActiveReplyCommentId(undefined);
    };

    const handleReply = (commentId: string, replyContent: string) => {
      alert(`Reply submitted for comment ${commentId}: ${replyContent}`);
      setShowReplyEditor(false);
      setActiveReplyCommentId(undefined);
    };

    return (
      <CommentCard
        {...args}
        showReplyEditor={showReplyEditor}
        activeReplyCommentId={activeReplyCommentId}
        onReply={handleReply}
        onReplyButtonClick={handleReplyButtonClick}
        onReplyToggle={handleReplyToggle}
      />
    );
  },
  args: {
    ...Default.args,
    commentId: "media-comment",
    content:
      '<h3>Project Update with Media</h3><p>Here\'s a quick video overview of our progress:</p><div data-type="simple-video" style="margin: 8px 0; max-width: 100%;"><video controls preload="metadata" style="max-width: 100%; height: auto; border-radius: 8px; border: 1px solid #E5E7EB; display: block;"><source src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4" type="video/mp4">Your browser does not support the video tag.</video></div><p>And here\'s a reference from YouTube:</p><iframe width="560" height="315" src="https://www.youtube.com/embed/dQw4w9WgXcQ" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen style="max-width: 100%; border-radius: 8px;"></iframe><p>Both video types should display correctly and remain stable when typing in the reply editor!</p>',
    replies: [],
    actionButtonLabels: defaultActionButtonLabels,
  },
  parameters: {
    docs: {
      description: {
        story:
          "Demonstrates support for multiple media types including native HTML5 video and YouTube iframes. Both should display correctly and remain stable when interacting with the reply editor.",
      },
    },
  },
};
