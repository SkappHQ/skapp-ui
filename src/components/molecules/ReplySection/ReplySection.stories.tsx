import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import ReplySection from "./ReplySection";
import { storyAvatars } from "../../../assets/stories";

const meta: Meta<typeof ReplySection> = {
  title: "Components/Molecules/ReplySection",
  component: ReplySection,
  parameters: {
    docs: {
      description: {
        component:
          "A reply section component that provides a rich text editor interface for composing replies. Features current user avatar, rich text editing capabilities, configurable indentation for nested replies, and action buttons for saving or canceling the reply.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    replyContent: {
      control: "text",
      description: "The current content of the reply being composed",
    },
    activeReplyCommentId: {
      control: "text",
      description: "ID of the comment being replied to",
    },
    currentUserAvatarProps: {
      control: { type: "object" },
      description: "Avatar props for the current user composing the reply",
    },
    editorTexts: {
      control: { type: "object" },
      description: "Text labels and configuration for the rich text editor",
    },
    editorButtonLabels: {
      control: { type: "object" },
      description: "Labels for the cancel and save buttons",
    },
    ariaLabels: {
      control: { type: "object" },
      description: "ARIA labels for accessibility support",
    },
    applyIndentation: {
      control: "boolean",
      description:
        "Whether to apply left margin indentation (defaults to true)",
    },
    onCancelReply: {
      action: "cancel-reply",
      description: "Handler called when the cancel button is clicked",
    },
    onSaveReply: {
      action: "save-reply",
      description: "Handler called when the save/comment button is clicked",
    },
    setReplyContent: {
      action: "content-changed",
      description: "Handler called when the reply content changes",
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
  comment: "Reply",
};

const currentUserAvatarProps = {
  id: "current-user",
  src: storyAvatars[6],
  alt: "Current User",
  firstName: "Sarah",
  lastName: "Wilson",
  size: "sm" as const,
};

const defaultAriaLabels = {
  replyLabelledby: "reply-section-label",
  replyCard: "Reply composition area",
};

export const Default: Story = {
  args: {
    replyContent: "",
    activeReplyCommentId: "comment-1",
    currentUserAvatarProps,
    editorTexts: defaultEditorTexts,
    editorButtonLabels: defaultEditorButtonLabels,
    ariaLabels: defaultAriaLabels,
    onCancelReply: () => alert("Reply cancelled"),
    onSaveReply: () => alert("Reply saved"),
    setReplyContent: (value: string) => console.log("Reply content:", value),
  },
};

export const Loading: Story = {
  args: {
    ...Default.args,
    isLoading: true,
  },
};

export const WithInitialContent: Story = {
  args: {
    ...Default.args,
    replyContent:
      "This is some initial reply content that was previously typed.",
    activeReplyCommentId: "comment-2",
  },
  parameters: {
    docs: {
      description: {
        story:
          "Reply section with pre-populated content, useful for draft replies or edit scenarios.",
      },
    },
  },
};

export const WithMentionContent: Story = {
  args: {
    ...Default.args,
    replyContent:
      "@John Doe Thanks for your feedback! I'll look into this issue.",
    activeReplyCommentId: "comment-3",
  },
  parameters: {
    docs: {
      description: {
        story:
          "Reply section with mention syntax, demonstrating how the component handles user mentions.",
      },
    },
  },
};

export const WithFormattedContent: Story = {
  args: {
    ...Default.args,
    replyContent:
      "<p>Here's a reply with <strong>bold text</strong> and <em>italic formatting</em>.</p>",
    activeReplyCommentId: "comment-4",
  },
  parameters: {
    docs: {
      description: {
        story:
          "Reply section with rich text formatting, showing how HTML content is handled.",
      },
    },
  },
};

export const Interactive: Story = {
  render: (args) => {
    const [replyContent, setReplyContent] = React.useState(
      args.replyContent || "",
    );

    const handleContentChange = (value: string) => {
      setReplyContent(value);
      console.log("Reply content updated:", value);
    };

    const handleSaveReply = () => {
      if (replyContent.trim()) {
        alert(`Reply saved: ${replyContent}`);
        setReplyContent("");
      } else {
        alert("Please enter some content before saving.");
      }
    };

    const handleCancelReply = () => {
      if (replyContent.trim()) {
        const confirmed = confirm(
          "Are you sure you want to discard your reply?",
        );
        if (confirmed) {
          setReplyContent("");
          alert("Reply cancelled");
        }
      } else {
        alert("Reply cancelled");
      }
    };

    return (
      <ReplySection
        {...args}
        replyContent={replyContent}
        setReplyContent={handleContentChange}
        onSaveReply={handleSaveReply}
        onCancelReply={handleCancelReply}
      />
    );
  },
  args: {
    ...Default.args,
    replyContent: "",
    activeReplyCommentId: "interactive-comment",
  },
  parameters: {
    docs: {
      description: {
        story:
          "Fully interactive reply section with stateful content management and confirmation dialogs.",
      },
    },
  },
};

export const WithLongContent: Story = {
  args: {
    ...Default.args,
    replyContent:
      "This is a much longer reply that demonstrates how the component handles extended content. The rich text editor should accommodate this longer text while maintaining proper layout and functionality. Users can format this text using the available toolbar options.",
    activeReplyCommentId: "comment-7",
  },
  parameters: {
    docs: {
      description: {
        story:
          "Reply section with extended content to test text wrapping and editor height behavior.",
      },
    },
  },
};
