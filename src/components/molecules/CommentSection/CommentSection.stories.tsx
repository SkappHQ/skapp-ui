import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import CommentSection from "./CommentSection";
import { storyAvatars } from "../../../assets/stories";

const meta: Meta<typeof CommentSection> = {
  title: "Components/Molecules/CommentSection",
  component: CommentSection,
  parameters: {
    docs: {
      description: {
        component:
          "A comment section component that displays user information, comment content, and action buttons. Supports editing mode with a rich text editor and conditional rendering based on user permissions.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    commentId: {
      control: "text",
      description: "Unique identifier for the comment",
    },
    avatarProps: {
      control: { type: "object" },
      description: "Props to pass to the internal Avatar component",
    },
    timestamp: {
      control: "text",
      description: "Date when the comment was posted",
    },
    content: {
      control: "text",
      description: "The main content of the comment",
    },
    isEditing: {
      control: "boolean",
      description: "Whether the comment is currently being edited",
    },
    isCurrentUserComment: {
      control: "boolean",
      description: "Whether this comment belongs to the current user",
    },
    editedContent: {
      control: "text",
      description: "The content being edited (used in edit mode)",
    },
    isDeleted: {
      control: "boolean",
      description: "Whether the comment has been deleted",
    },
    isReply: {
      control: "boolean",
      description:
        "Whether this is a reply to another comment (affects deletion behavior)",
    },
    userStatus: {
      control: "text",
      description:
        'Status label appended after the user\'s name (e.g. "(Removed)").',
    },
    editorTexts: {
      control: { type: "object" },
      description: "Text labels for the rich text editor",
    },
    editorButtonLabels: {
      control: { type: "object" },
      description: "Labels for editor action buttons",
    },
    ariaLabels: {
      control: { type: "object" },
      description: "Accessibility labels for action buttons",
    },
    actionButtonLabels: {
      control: { type: "object" },
      description: "Labels for action buttons in the comment section",
    },
    onReplyClick: {
      action: "reply-clicked",
      description: "Handler called when reply button is clicked",
    },
    onEditClick: {
      action: "edit-clicked",
      description: "Handler called when edit button is clicked",
    },
    onDeleteClick: {
      action: "delete-clicked",
      description: "Handler called when delete button is clicked",
    },
    onCancelEdit: {
      action: "cancel-edit",
      description: "Handler called when edit is cancelled",
    },
    onSaveEdit: {
      action: "save-edit",
      description: "Handler called when edit is saved",
    },
    setEditedContent: {
      action: "content-changed",
      description: "Handler called when edited content changes",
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

const defaultEditorButtonLabels = {
  cancel: "Cancel",
  comment: "Save",
};

const defaultActionButtonLabels = {
  reply: "Reply",
  edit: "Edit",
  delete: "Delete",
};

const sampleAvatarProps = {
  id: "user-1",
  src: storyAvatars[7],
  alt: "Lily Baker",
  firstName: "Lily",
  lastName: "Baker",
  size: "sm" as const,
};

export const Default: Story = {
  args: {
    commentId: "comment-1",
    avatarProps: sampleAvatarProps,
    timestamp: "19th Jan 2022",
    content: "This is a sample comment to demonstrate the default appearance.",
    isEditing: false,
    isCurrentUserComment: true,
    editedContent:
      "This is a sample comment to demonstrate the default appearance.",
    editorTexts: defaultEditorTexts,
    editorButtonLabels: defaultEditorButtonLabels,
    actionButtonLabels: defaultActionButtonLabels,
    onReplyClick: () => alert("Reply clicked"),
    onEditClick: () => alert("Edit clicked"),
    onDeleteClick: () => alert("Delete clicked"),
    onCancelEdit: () => alert("Cancel edit"),
    onSaveEdit: () => alert("Save edit"),
    setEditedContent: (value: string) => console.log("Content changed:", value),
  },
};

export const OtherUserComment: Story = {
  args: {
    ...Default.args,
    commentId: "comment-2",
    avatarProps: {
      id: "user-2",
      src: storyAvatars[0],
      alt: "Joshua Carter",
      firstName: "Joshua",
      lastName: "Carter",
      size: "sm",
    },
    isCurrentUserComment: false,
    content:
      "This comment is from another user, so edit and delete buttons are hidden.",
    editedContent:
      "This comment is from another user, so edit and delete buttons are hidden.",
    actionButtonLabels: defaultActionButtonLabels,
  },
};

export const EditingMode: Story = {
  args: {
    ...Default.args,
    isEditing: true,
    actionButtonLabels: defaultActionButtonLabels,
  },
};

export const EditingLoading: Story = {
  args: {
    ...EditingMode.args,
    isLoading: true,
  },
};

export const DeletedComment: Story = {
  args: {
    ...Default.args,
    commentId: "comment-deleted",
    isDeleted: true,
    isReply: false,
    editedContent: "This comment has been deleted",
    actionButtonLabels: defaultActionButtonLabels,
  },
};

export const DeletedReply: Story = {
  args: {
    ...Default.args,
    commentId: "reply-deleted",
    isDeleted: true,
    isReply: true,
    editedContent: "This reply has been deleted",
    actionButtonLabels: defaultActionButtonLabels,
  },
  parameters: {
    docs: {
      description: {
        story:
          "Deleted reply shows user info and actions, unlike deleted root comments.",
      },
    },
  },
};

export const ComparisonDeletedStates: Story = {
  render: () => (
    <div className="space-y-6">
      <div>
        <h3 className="mb-2 text-lg font-semibold">Deleted Root Comment</h3>
        <p className="mb-4 text-sm text-gray-600">
          User info and actions are hidden
        </p>
        <CommentSection
          commentId="deleted-root"
          avatarProps={sampleAvatarProps}
          timestamp="19th Jan 2022"
          content="This root comment has been deleted"
          isEditing={false}
          isCurrentUserComment={true}
          editedContent="This root comment has been deleted"
          isDeleted={true}
          isReply={false}
          editorTexts={defaultEditorTexts}
          editorButtonLabels={defaultEditorButtonLabels}
          actionButtonLabels={defaultActionButtonLabels}
          onReplyClick={() => alert("Reply clicked")}
          onEditClick={() => alert("Edit clicked")}
          onDeleteClick={() => alert("Delete clicked")}
          onCancelEdit={() => alert("Cancel edit")}
          onSaveEdit={() => alert("Save edit")}
          setEditedContent={(value: string) =>
            console.log("Content changed:", value)
          }
          onImageUpload={async () => ""}
          onFileUpload={async () => ""}
        />
      </div>

      <div>
        <h3 className="mb-2 text-lg font-semibold">Deleted Reply</h3>
        <p className="mb-4 text-sm text-gray-600">
          User info and actions remain visible
        </p>
        <CommentSection
          commentId="deleted-reply"
          avatarProps={sampleAvatarProps}
          timestamp="19th Jan 2022"
          content="This reply has been deleted"
          isEditing={false}
          isCurrentUserComment={true}
          editedContent="This reply has been deleted"
          isDeleted={true}
          isReply={true}
          editorTexts={defaultEditorTexts}
          editorButtonLabels={defaultEditorButtonLabels}
          actionButtonLabels={defaultActionButtonLabels}
          onReplyClick={() => alert("Reply clicked")}
          onEditClick={() => alert("Edit clicked")}
          onDeleteClick={() => alert("Delete clicked")}
          onCancelEdit={() => alert("Cancel edit")}
          onSaveEdit={() => alert("Save edit")}
          setEditedContent={(value: string) =>
            console.log("Content changed:", value)
          }
          onImageUpload={async () => ""}
          onFileUpload={async () => ""}
        />
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Side-by-side comparison showing different behavior for deleted root comments vs deleted replies.",
      },
    },
  },
};

export const LongContent: Story = {
  args: {
    ...Default.args,
    commentId: "comment-4",
    content:
      "This is a much longer comment that demonstrates how the component handles extended text content. It should wrap properly and maintain good readability while preserving the layout structure and action buttons accessibility.",
    editedContent:
      "This is a much longer comment that demonstrates how the component handles extended text content. It should wrap properly and maintain good readability while preserving the layout structure and action buttons accessibility.",
  },
};

export const WithHTMLContent: Story = {
  args: {
    ...Default.args,
    commentId: "comment-5",
    content:
      '<p>This comment contains <strong>bold text</strong>, <em>italic text</em>, and <a target="_blank" rel="noopener noreferrer nofollow" href="https://example.com/" style="color: rgb(59, 130, 246); text-decoration: underline; cursor: pointer; font-family: var(--app-font), sans-serif;">a link</a>.</p>',
    editedContent:
      '<p>This comment contains <strong>bold text</strong>, <em>italic text</em>, and <a target="_blank" rel="noopener noreferrer nofollow" href="https://example.com/" style="color: rgb(59, 130, 246); text-decoration: underline; cursor: pointer; font-family: var(--app-font), sans-serif;">a link</a>.</p>',
  },
};

export const InteractiveDelete: Story = {
  render: (args) => {
    const [isDeleted, setIsDeleted] = React.useState(false);
    const [editedContent, setEditedContent] = React.useState(
      args.content || "",
    );

    const handleDeleteClick = () => {
      // Simulate the delete action with confirmation
      const confirmed = window.confirm(
        "Are you sure you want to delete this comment?",
      );
      if (confirmed) {
        setIsDeleted(true);
        setEditedContent("The comment is deleted");
        alert("Comment has been deleted successfully!");
      }
    };

    return (
      <div className="space-y-4">
        <div className="rounded-lg bg-blue-50 p-4">
          <h4 className="mb-2 font-semibold text-blue-900">
            Delete Comment Demo
          </h4>
          <p className="text-sm text-blue-700">
            Click the "Delete" button below to see how the comment status
            updates to deleted and the content changes to "The comment is
            deleted".
          </p>
        </div>
        <CommentSection
          {...args}
          isDeleted={isDeleted}
          editedContent={editedContent}
          onDeleteClick={handleDeleteClick}
          onReplyClick={() => alert("Reply clicked")}
          onEditClick={() => alert("Edit clicked")}
          onCancelEdit={() => alert("Cancel edit")}
          onSaveEdit={() => alert("Save edit")}
          setEditedContent={(value: string) =>
            console.log("Content changed:", value)
          }
        />
      </div>
    );
  },
  args: {
    ...Default.args,
    commentId: "delete-demo-comment",
    content:
      "This is a comment that can be deleted. Click the delete button to see the behavior.",
    editedContent:
      "This is a comment that can be deleted. Click the delete button to see the behavior.",
    isCurrentUserComment: true,
  },
  parameters: {
    docs: {
      description: {
        story:
          "Interactive demo showing the delete functionality. When deleted, the comment status updates to 'deleted' and content changes to 'The comment is deleted'.",
      },
    },
  },
};

export const RemovedUserStatus: Story = {
  args: {
    ...Default.args,
    commentId: "comment-removed",
    avatarProps: {
      id: "user-removed",
      src: undefined,
      alt: "Lily Baker",
      firstName: "Lily",
      lastName: "Baker",
      size: "sm" as const,
    },
    userStatus: "(Removed)",
    isCurrentUserComment: false,
    content: "This comment is from a user who has been removed.",
    editedContent: "This comment is from a user who has been removed.",
  },
  parameters: {
    docs: {
      description: {
        story:
          'Displays the "(Removed)" status tag next to the user\'s name when their account has been removed.',
      },
    },
  },
};

export const DeletedUser: Story = {
  args: {
    ...Default.args,
    commentId: "comment-deleted-user",
    avatarProps: {
      id: "user-deleted",
      src: undefined,
      alt: "Deleted User",
      firstName: "Deleted",
      lastName: "User",
      size: "sm" as const,
      isPlaceholder: true,
    },
    userStatus: undefined,
    isCurrentUserComment: false,
    content: "This comment is from a user whose account has been deleted.",
    editedContent:
      "This comment is from a user whose account has been deleted.",
  },
  parameters: {
    docs: {
      description: {
        story:
          'Displays a placeholder avatar and the static name "Deleted User" for comments authored by a deleted account.',
      },
    },
  },
};

export const Interactive: Story = {
  render: (args) => {
    const [isEditing, setIsEditing] = React.useState(false);
    const [editedContent, setEditedContent] = React.useState(
      args.content || "",
    );
    const [currentContent, setCurrentContent] = React.useState(
      args.content || "",
    );

    const handleEditClick = () => {
      setIsEditing(true);
      setEditedContent(currentContent);
    };

    const handleCancelEdit = () => {
      setIsEditing(false);
      setEditedContent(currentContent);
    };

    const handleSaveEdit = () => {
      setCurrentContent(editedContent);
      setIsEditing(false);
      alert(`Comment saved: ${editedContent}`);
    };

    const handleContentChange = (value: string) => {
      setEditedContent(value);
    };

    return (
      <CommentSection
        {...args}
        content={currentContent}
        isEditing={isEditing}
        editedContent={editedContent}
        onEditClick={handleEditClick}
        onCancelEdit={handleCancelEdit}
        onSaveEdit={handleSaveEdit}
        setEditedContent={handleContentChange}
        onReplyClick={() => alert("Reply clicked")}
        onDeleteClick={() => alert("Delete clicked")}
      />
    );
  },
  args: {
    ...Default.args,
    commentId: "interactive-comment",
    content: "Click the edit button to modify this comment content.",
  },
};
