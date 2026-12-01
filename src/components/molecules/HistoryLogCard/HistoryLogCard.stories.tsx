import React, { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import HistoryLogCard, { HistoryEntry } from "./HistoryLogCard";
import TruncatedText from "../../atoms/TruncatedText";

const meta: Meta<typeof HistoryLogCard> = {
  title: "Components/Molecules/HistoryLogCard",
  component: HistoryLogCard,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    entries: {
      description:
        "Array of history entries to display. Each entry's `user` object accepts an `isPlaceholder` boolean to show a generic avatar icon instead of an image or initials.",
      control: { type: "object" },
    },
    className: {
      description: "Custom class name for the container",
      control: { type: "text" },
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// Mock data for stories
const sampleEntry: HistoryEntry = {
  id: "1",
  user: {
    firstName: "John",
    lastName: "Doe",
    avatarUrl: undefined,
    avatarSize: "sm",
  },
  timestamp: "Aug 20, 2024, 2:30 PM",
  description: "created the item",
};

const statusChangeEntry: HistoryEntry = {
  id: "2",
  user: {
    firstName: "Jane",
    lastName: "Smith",
    avatarUrl: undefined,
    avatarSize: "sm",
  },
  timestamp: "Aug 20, 2024, 4:45 PM",
  description: "updated status",
  secondaryDescription: "Status: ",
  beforeValue: <span className="body2 font-medium">To Do</span>,
  afterValue: <span className="body2 font-medium">In Progress</span>,
};

const longTextEntry: HistoryEntry = {
  id: "3",
  user: {
    firstName: "Emma",
    lastName: "Wilson",
    avatarUrl: undefined,
    avatarSize: "sm",
  },
  timestamp: "Aug 22, 2024, 2:15 PM",
  description: "updated description",
  secondaryDescription: "Description: ",
  beforeValue: (
    <TruncatedText
      text="This is a very long description that contains multiple sentences and should span several lines when displayed in the component. The text is intentionally verbose to demonstrate the three-line truncation functionality that has been implemented. This should trigger the read more button to appear when the content exceeds three lines of text in the user interface."
      uniqueKey="longtext-before-value"
      className="body2 font-medium"
    />
  ),
  afterValue: (
    <TruncatedText
      text="This is an updated very long description that also contains multiple sentences and should span several lines when displayed. The updated text is also intentionally verbose to test the three-line truncation functionality for the after value as well. Both before and after values should handle truncation independently, each showing their own read more/less buttons when the content exceeds the three-line limit."
      uniqueKey="longtext-after-value"
      className="body2 font-medium"
    />
  ),
};

const statusWithIconsEntry: HistoryEntry = {
  id: "4",
  user: {
    firstName: "Alex",
    lastName: "Chen",
    avatarUrl: undefined,
    avatarSize: "sm",
  },
  timestamp: "Aug 23, 2024, 10:15 AM",
  description: "changed priority",
  secondaryDescription: "Priority: ",
  beforeValue: (
    <div className="flex items-center gap-1">
      <div className="h-3 w-3 rounded-full bg-yellow-500"></div>
      <span className="body2 font-medium">Low</span>
    </div>
  ),
  afterValue: (
    <div className="flex items-center gap-1">
      <div className="h-3 w-3 rounded-full bg-red-500"></div>
      <span className="body2 font-medium">High</span>
    </div>
  ),
};

const truncatedDescriptionEntry: HistoryEntry = {
  id: "5",
  user: {
    firstName: "Sarah",
    lastName: "Johnson",
    avatarUrl: undefined,
    avatarSize: "sm",
  },
  timestamp: "Aug 24, 2024, 1:30 PM",
  secondaryDescription: (
    <TruncatedText
      text="This is a very long description that demonstrates how to use TruncatedText as a React node for the description field. The description can contain multiple sentences and will be truncated after three lines with a read more button. This provides a clean way to handle long descriptions while maintaining the component's flexibility."
      uniqueKey="description-truncated-example"
    />
  ),
};

// Stories showcasing single activities to highlight reusability
export const Default: Story = {
  args: {
    entries: [sampleEntry],
  },
};

export const StatusChange: Story = {
  args: {
    entries: [statusChangeEntry],
  },
};

export const WithIcons: Story = {
  args: {
    entries: [statusWithIconsEntry],
  },
};

// Stories demonstrating rich React content
const richDescriptionEntry: HistoryEntry = {
  id: "6",
  user: {
    firstName: "Michael",
    lastName: "Brown",
    avatarUrl: undefined,
    avatarSize: "sm",
  },
  timestamp: "Aug 25, 2024, 9:00 AM",
  description: (
    <>
      updated the <strong>task details</strong>
    </>
  ),
};

const richStatusChangeEntry: HistoryEntry = {
  id: "7",
  user: {
    firstName: "Lisa",
    lastName: "Anderson",
    avatarUrl: undefined,
    avatarSize: "sm",
  },
  timestamp: "Aug 26, 2024, 11:30 AM",
  description: (
    <>
      changed <em>status</em>
    </>
  ),
  secondaryDescription: <strong>Status: </strong>,
  beforeValue: (
    <span className="body2 font-medium" style={{ color: "#6B7280" }}>
      To Do
    </span>
  ),
  afterValue: (
    <span className="body2 font-medium" style={{ color: "#10B981" }}>
      Completed
    </span>
  ),
};

const richPriorityChangeEntry: HistoryEntry = {
  id: "8",
  user: {
    firstName: "David",
    lastName: "Martinez",
    avatarUrl: undefined,
    avatarSize: "sm",
  },
  timestamp: "Aug 27, 2024, 3:45 PM",
  description: "updated priority level",
  secondaryDescription: <strong>Priority: </strong>,
  beforeValue: (
    <div className="flex items-center gap-1">
      <div className="h-3 w-3 rounded-full bg-orange-500"></div>
      <span className="body2 font-medium">Medium</span>
    </div>
  ),
  afterValue: (
    <div className="flex items-center gap-1">
      <div className="h-3 w-3 rounded-full bg-red-500"></div>
      <span className="body2 font-medium">High</span>
    </div>
  ),
};

const richComplexEntry: HistoryEntry = {
  id: "9",
  user: {
    firstName: "Rachel",
    lastName: "Taylor",
    avatarUrl: undefined,
    avatarSize: "sm",
  },
  timestamp: "Aug 28, 2024, 4:20 PM",
  description: (
    <>
      added{" "}
      <button
        type="button"
        className="text-blue-500 underline"
        onClick={() => {}}
      >
        linked content
      </button>
    </>
  ),
  secondaryDescription: <strong>Description: </strong>,
  beforeValue: (
    <span className="body2 font-medium" style={{ color: "#6B7280" }}>
      No description
    </span>
  ),
  afterValue: (
    <span className="body2 font-medium">
      Added{" "}
      <code className="rounded bg-gray-100 px-1 py-0.5 font-mono">
        API integration
      </code>{" "}
      details
    </span>
  ),
};

// Story showcasing rich React content in description
export const WithRichDescription: Story = {
  args: {
    entries: [richDescriptionEntry],
  },
};

// Story showcasing rich React content in status change
export const WithRichStatusChange: Story = {
  args: {
    entries: [richStatusChangeEntry],
  },
};

// Story showcasing rich React content in priority change
export const WithRichPriorityChange: Story = {
  args: {
    entries: [richPriorityChangeEntry],
  },
};

// Story showcasing complex React content with links and code
export const WithComplexContent: Story = {
  args: {
    entries: [richComplexEntry],
  },
};

// Story using dangerouslySetInnerHTML for secondaryDescription
const htmlSecondaryDescriptionEntry: HistoryEntry = {
  id: "18",
  user: {
    firstName: "Nina",
    lastName: "Carter",
    avatarUrl: undefined,
    avatarSize: "sm",
  },
  timestamp: "Sep 6, 2024, 11:00 AM",
  description: "added a nice comment",
  secondaryDescription: (
    <span
      dangerouslySetInnerHTML={{
        __html:
          '<p style="font-size: 14px; font-weight: 400; line-height: 1.6; margin-top: 8px; margin-bottom: 8px; font-family: Poppins, sans-serif;"><strong>Nice comment <u>Underline</u></strong></p>',
      }}
    />
  ),
};

export const WithHtmlSecondaryDescription: Story = {
  args: {
    entries: [htmlSecondaryDescriptionEntry],
  },
};

// Story showcasing multiple entries with mixed React content
export const MixedContentEntries: Story = {
  args: {
    entries: [
      sampleEntry,
      statusChangeEntry,
      richDescriptionEntry,
      richStatusChangeEntry,
      longTextEntry,
      statusWithIconsEntry,
      richPriorityChangeEntry,
      richComplexEntry,
    ],
  },
};

// Custom component showing expand/collapse functionality built into content
const ExpandableContent: React.FC<{
  text: string;
  expandText?: string;
  collapseText?: string;
}> = ({ text, expandText = "Read more", collapseText = "Read less" }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isClamped, setIsClamped] = useState(false);
  const contentRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const checkClamping = () => {
      if (contentRef.current) {
        setIsClamped(
          contentRef.current.scrollHeight > contentRef.current.clientHeight,
        );
      }
    };

    checkClamping();
    window.addEventListener("resize", checkClamping);
    return () => window.removeEventListener("resize", checkClamping);
  }, [text]);

  return (
    <div>
      <div
        ref={contentRef}
        className={`min-w-0 ${isExpanded ? "" : "line-clamp-3"}`}
      >
        {text}
      </div>
      {isClamped && (
        <button
          type="button"
          onClick={() => setIsExpanded(!isExpanded)}
          className="text-primary-accent hover:text-primary-accent/80 mt-1 text-sm font-medium focus:outline-none focus-visible:underline"
          aria-expanded={isExpanded}
        >
          {isExpanded ? collapseText : expandText}
        </button>
      )}
    </div>
  );
};

// Story demonstrating expand/collapse built into the content
const expandableContentEntry: HistoryEntry = {
  id: "25",
  user: {
    firstName: "Emma",
    lastName: "Thompson",
    avatarUrl: undefined,
    avatarSize: "sm",
  },
  timestamp: "Sep 15, 2024, 2:30 PM",
  description: "added a detailed comment",
  secondaryDescription: (
    <ExpandableContent text="This is a very long description that demonstrates how to build expand/collapse functionality directly into the content passed to secondaryDescription. The description can contain multiple sentences and will be truncated after three lines with a read more button. This provides a clean way to handle long descriptions while maintaining the component's flexibility. You can pass any React node as secondaryDescription, including components with their own state and interaction logic." />
  ),
};

const expandableHtmlContentEntry: HistoryEntry = {
  id: "26",
  user: {
    firstName: "Michael",
    lastName: "Roberts",
    avatarUrl: undefined,
    avatarSize: "sm",
  },
  timestamp: "Sep 15, 2024, 3:45 PM",
  description: "updated the documentation",
  secondaryDescription: (
    <ExpandableContent
      text="Documentation: The new feature includes support for HTML content rendering using dangerouslySetInnerHTML. This allows rich text formatting including bold, italic, underline, and custom styling. It's particularly useful for user-generated content or when integrating with rich text editors. Remember to sanitize HTML content to prevent XSS attacks. The implementation is flexible and can handle various content types while maintaining a clean and consistent user interface."
      expandText="Show more"
      collapseText="Show less"
    />
  ),
};

export const RemovedUserStatus: Story = {
  args: {
    entries: [
      {
        id: "removed-1",
        user: {
          firstName: "Lily",
          lastName: "Baker",
          avatarUrl: undefined,
          avatarSize: "sm",
          userStatus: "(Removed)",
        },
        timestamp: "Aug 20, 2024, 2:30 PM",
        description: "updated the item",
      },
    ],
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
    entries: [
      {
        id: "deleted-user-1",
        user: {
          firstName: "Deleted",
          lastName: "User",
          avatarUrl: undefined,
          avatarSize: "sm",
          isPlaceholder: true,
        },
        timestamp: "Aug 21, 2024, 10:00 AM",
        description: "created the item",
      },
    ],
  },
  parameters: {
    docs: {
      description: {
        story:
          'Displays a placeholder avatar and the static name "Deleted User" for entries authored by a deleted account.',
      },
    },
  },
};

export const WithExpandableContent: Story = {
  name: "With Expandable Content (Built into Props)",
  args: {
    entries: [expandableContentEntry, expandableHtmlContentEntry],
  },
  parameters: {
    docs: {
      description: {
        story:
          "This story demonstrates how to implement expand/collapse functionality by building it into the content passed as props. The HistoryLogCard component itself doesn't manage expansion state - instead, you can pass a custom component with expand/collapse logic as the secondaryDescription prop.",
      },
    },
  },
};
