import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import ApprovalCard from "./ApprovalCard";
import { EditIcon, TrashIcon, DownloadIcon } from "../../../icons";

const meta: Meta<typeof ApprovalCard> = {
  title: "Components/Molecules/ApprovalCard",
  component: ApprovalCard,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: `
# ApprovalCard Component

A collapsible card that displays user approval information with expandable details.

## Features

✨ **Role Alignment Control**: Configure consistent role positioning across cards  
👤 **User Name Width Control**: Prevent long names from displacing role text  
🎨 **Customizable Background**: Control card background color via props  
📝 **Rich Text Editor Integration**: Edit remarks with full rich text support  
🔒 **HTML Sanitization**: Safe rendering of user content with DOMPurify  
♿ **Full Accessibility Support**: Complete ARIA labels and keyboard navigation  
🌍 **Localization Ready**: All text content provided via props  

## Background Color Control

The \`backgroundColor\` prop allows you to control the card's background color:

### Basic Background Colors
\`\`\`tsx
<ApprovalCard
  backgroundColor="bg-white"    // Default white
  backgroundColor="bg-gray-50"  // Light gray
  backgroundColor="bg-blue-50"  // Light blue
  backgroundColor="bg-green-50" // Light green
  // ...other props
/>
\`\`\`

### Custom Styling with className
\`\`\`tsx
<ApprovalCard
  backgroundColor="bg-blue-50"
  className="border border-blue-200 rounded-lg p-4 shadow-md"
  // ...other props
/>
\`\`\`  

## Role Alignment Configuration

The \`roleConfig\` prop allows you to control how role text is positioned and aligned:

### Fixed Width for Consistent Alignment
\`\`\`tsx
<ApprovalCard
  roleConfig={{
    useFixedWidth: true,
    fixedWidth: "120px",
    textAlign: "left"
  }}
  // ...other props
/>
\`\`\`

### Custom Styling
\`\`\`tsx
<ApprovalCard
  roleConfig={{
    className: "ml-4 w-32 text-center bg-gray-100 rounded"
  }}
  // ...other props
/>
\`\`\`

## User Name Width Control

The \`userConfig\` prop prevents long user names from pushing role text to inconsistent positions:

### Basic Width Constraint
\`\`\`tsx
<ApprovalCard
  userConfig={{
    maxWidth: "200px",
    truncate: true
  }}
  // ...other props
/>
\`\`\`

### Custom User Styling
\`\`\`tsx
<ApprovalCard
  userConfig={{
    maxWidth: "150px",
    truncate: true,
    className: "border border-gray-200 rounded"
  }}
  // ...other props
/>
\`\`\`

### Available Options
**roleConfig:**
- **useFixedWidth**: Set to \`true\` for consistent width across cards
- **fixedWidth**: Specify width (e.g., "120px", "8rem")
- **textAlign**: Choose alignment ("left", "center", "right")
- **className**: Override with custom CSS classes

**userConfig:**
- **maxWidth**: Maximum width for user name (e.g., "200px", "12rem")
- **truncate**: Whether to show ellipsis for overflow (default: true)
- **className**: Custom CSS classes for user chip container

## Usage

\`\`\`tsx
import { ApprovalCard } from '@skapphq/skapp-ui';

<ApprovalCard
  user={{
    name: "John Doe",
    avatar: "https://example.com/avatar.jpg",
    firstName: "John",
    lastName: "Doe"
  }}
  date="2023-09-10"
  role="Manager"
  status="approved"
  roleConfig={{
    useFixedWidth: true,
    fixedWidth: "120px",
    textAlign: "left"
  }}
  kebabMenuProps={{
    id: "approval-menu",
    menuItems: [/* menu items */]
  }}
/>
\`\`\`
        `,
      },
    },
  },
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof ApprovalCard>;

/**
 * SECURITY NOTE: The ApprovalCard component uses DOMPurify to sanitize HTML content by default.
 *
 * - When `viewRemarks.sanitize` is true or undefined: Content is sanitized using DOMPurify
 * - When `viewRemarks.sanitize` is false: Raw HTML is rendered WITHOUT sanitization (SECURITY RISK)
 *
 * Only disable sanitization if you're handling content sanitization elsewhere in your application.
 * Always sanitize user-generated content to prevent XSS attacks.
 */

// Sample kebab menu props
const sampleKebabMenuProps = {
  id: "approval-card-kebab-menu",
  menuItems: [
    {
      id: "edit",
      label: "Edit",
      onClick: () => alert("Edit clicked"),
      icon: { start: <EditIcon /> },
    },
    {
      id: "download",
      label: "Download",
      onClick: () => alert("Download clicked"),
      icon: { start: <DownloadIcon /> },
    },
    {
      id: "delete",
      label: "Delete",
      onClick: () => alert("Delete clicked"),
      icon: { start: <TrashIcon /> },
    },
  ],
};

// Common props for all stories
const commonProps = {
  a11yLabels: {
    roleLabel: "Role",
    statusLabel: "Status",
    avatarLabel: "User avatar",
    dateLabel: "Date",
    accordionLabel: "Approval details section",
    remarksTitle: "Remarks",
  },
  statusLabels: {
    approved: "Approved",
    pending: "Pending",
    rejected: "Rejected",
  },
  viewRemarks: {
    title: "Remarks",
    sanitize: true,
    content: "",
    editAriaLabel: "Edit remarks",
    deleteAriaLabel: "Delete remarks",
    onDelete: () => {
      if (window.confirm("Are you sure you want to delete this remark?")) {
        console.log("Delete action would happen here");
      }
    },
  },
  textEditorProps: {
    setContent: (html: string) => {},
    onImageUpload: async (file: File) => Promise.resolve(""),
    onFileUpload: async (file: File) => Promise.resolve(""),
    showToolbar: true,
    editable: true,
    texts: {
      bold: "Bold",
      italic: "Italic",
      underline: "Underline",
      strikethrough: "Strikethrough",
      removeLink: "Remove link",
      addLink: "Add link",
      codeBlock: "Code block",
      fontColor: "Font color",
      bulletList: "Bullet list",
      orderedList: "Ordered list",
      taskList: "Task list",
      attach: "Attach",
      image: "Image",
      mention: "Mention",
      insertTable: "Insert table",
      inlineCode: "Inline code",
      colorPickerAriaLabel: "Color picker",
      linkDialog: {
        urlLabel: "URL",
        linkTextLabel: "Link text",
        urlPlaceholder: "Enter URL",
        linkTextPlaceholder: "Enter link text",
        cancelButton: "Cancel",
        addButton: "Add",
        updateButton: "Update",
      },
    },
  },
  cancelSaveButtons: {
    onCancel: () => {},
    onSave: () => {},
    saveText: "Save",
    cancelText: "Cancel",
    saveAriaLabel: "Save remarks",
    cancelAriaLabel: "Cancel editing",
  },
};

// Helper function to create a story with different props
const createApprovalCardStory = (name: string, props: any) => ({
  args: {
    ...commonProps,
    ...props,
    viewRemarks: {
      ...commonProps.viewRemarks,
      ...props.viewRemarks,
    },
  },
});

export const Approved: Story = createApprovalCardStory("Approved", {
  user: {
    name: "Jane Smith",
    firstName: "Jane",
    lastName: "Smith",
  },
  date: "2023-09-10",
  role: "Project Manager",
  status: "approved",
  kebabMenuProps: sampleKebabMenuProps,
  viewRemarks: {
    ...commonProps.viewRemarks,
    content: "I've reviewed and approved this request.",
  },
});

export const Pending: Story = createApprovalCardStory("Pending", {
  user: {
    name: "Mike Johnson",
    firstName: "Mike",
    lastName: "Johnson",
  },
  date: "2023-09-09",
  role: "Team Lead",
  status: "pending",
  kebabMenuProps: sampleKebabMenuProps,
  viewRemarks: {
    ...commonProps.viewRemarks,
    content: "Still reviewing this request.",
  },
});

export const PendingWithApprovalButtons: Story = createApprovalCardStory(
  "PendingWithApprovalButtons",
  {
    user: {
      name: "Mike Johnson",
      firstName: "Mike",
      lastName: "Johnson",
    },
    date: "2023-09-09",
    role: "Team Lead",
    status: "pending",
    viewRemarks: {
      ...commonProps.viewRemarks,
      content: "This request requires your approval.",
    },
    kebabMenuProps: sampleKebabMenuProps,
    showApprovalDeclineButtons: {
      onApprove: () => alert("Approved by reviewer"),
      onDecline: () => alert("Declined by reviewer"),
      approveText: "Approve",
      declineText: "Decline",
      approveAriaLabel: "Approve this request",
      declineAriaLabel: "Decline this request",
      inputField: {
        placeholder: "Add a comment (optional)...",
        onInputClick: () =>
          console.log("Input field clicked - opening rich text editor"),
        inputProps: {
          state: "default",
        },
      },
    },
  },
);

export const Rejected: Story = createApprovalCardStory("Rejected", {
  user: {
    name: "Sarah Wilson",
    firstName: "Sarah",
    lastName: "Wilson",
  },
  date: "2023-09-08",
  role: "Quality Assurance",
  status: "rejected",
  kebabMenuProps: sampleKebabMenuProps,
  viewRemarks: {
    ...commonProps.viewRemarks,
    content: "This request needs more information before approval.",
  },
});

export const LongRemarks: Story = createApprovalCardStory("Long Remarks", {
  user: {
    name: "Chris Taylor",
    firstName: "Chris",
    lastName: "Taylor",
  },
  date: "2023-09-06",
  role: "Product Owner",
  status: "pending",
  viewRemarks: {
    ...commonProps.viewRemarks,
    content:
      "I need to check several things before approving this request. First, I want to verify that all the requirements have been met. Second, I need to ensure that the proposed solution follows our best practices. Finally, I need to coordinate with other stakeholders to get their input.",
  },
  kebabMenuProps: sampleKebabMenuProps,
});

// Story to demonstrate custom background color control
export const CustomBackgroundColor: Story = createApprovalCardStory(
  "Custom Background",
  {
    user: {
      name: "Background Demo",
      firstName: "Background",
      lastName: "Demo",
    },
    date: "2023-09-12",
    role: "Designer",
    status: "approved",
    backgroundColor: "bg-blue-50",
    className: "border border-blue-200 rounded-lg p-4",
    viewRemarks: {
      ...commonProps.viewRemarks,
      content: "This card demonstrates custom background color control.",
    },
  },
);

// Story to demonstrate different background colors
export const BackgroundColorVariations: Story = {
  render: () => (
    <div
      style={{
        width: "800px",
        display: "flex",
        flexDirection: "column",
        gap: "20px",
      }}
    >
      <div>
        <h3 style={{ marginBottom: "8px" }}>White Background (Default)</h3>
        <ApprovalCard
          {...commonProps}
          user={{
            name: "Default White",
            firstName: "Default",
            lastName: "White",
          }}
          date="2023-09-12"
          role="Manager"
          status="approved"
          backgroundColor="bg-white"
          className="rounded-lg border border-gray-200 p-4"
          viewRemarks={{
            ...commonProps.viewRemarks,
            content: "Default white background.",
          }}
        />
      </div>

      <div>
        <h3 style={{ marginBottom: "8px" }}>Light Gray Background</h3>
        <ApprovalCard
          {...commonProps}
          user={{
            name: "Light Gray",
            firstName: "Light",
            lastName: "Gray",
          }}
          date="2023-09-12"
          role="Team Lead"
          status="pending"
          backgroundColor="bg-gray-50"
          className="rounded-lg border border-gray-200 p-4"
          viewRemarks={{
            ...commonProps.viewRemarks,
            content: "Light gray background.",
          }}
        />
      </div>

      <div>
        <h3 style={{ marginBottom: "8px" }}>Light Blue Background</h3>
        <ApprovalCard
          {...commonProps}
          user={{
            name: "Light Blue",
            firstName: "Light",
            lastName: "Blue",
          }}
          date="2023-09-12"
          role="QA Engineer"
          status="rejected"
          backgroundColor="bg-blue-50"
          className="rounded-lg border border-blue-200 p-4"
          viewRemarks={{
            ...commonProps.viewRemarks,
            content: "Light blue background.",
          }}
        />
      </div>

      <div>
        <h3 style={{ marginBottom: "8px" }}>Light Green Background</h3>
        <ApprovalCard
          {...commonProps}
          user={{
            name: "Light Green",
            firstName: "Light",
            lastName: "Green",
          }}
          date="2023-09-12"
          role="Product Owner"
          status="approved"
          backgroundColor="bg-green-50"
          className="rounded-lg border border-green-200 p-4"
          viewRemarks={{
            ...commonProps.viewRemarks,
            content: "Light green background.",
          }}
        />
      </div>
    </div>
  ),
};

// Story to demonstrate input field with rich text editor
export const WithInputFieldAndRichTextEditor: Story = {
  render: () => {
    const [showRichTextEditor, setShowRichTextEditor] = React.useState(false);
    const [isExpanded, setIsExpanded] = React.useState(false);

    return (
      <div style={{ width: "800px" }}>
        <h3 style={{ marginBottom: "12px" }}>
          Input Field with Rich Text Editor Toggle
        </h3>
        <p style={{ marginBottom: "12px", color: "#666", fontSize: "14px" }}>
          Click the input field below the approve/decline buttons. This will:
          <br />• Expand the card automatically
          <br />• Show the rich text editor in the expanded content area
          <br />• Use Cancel to close the editor and collapse the card
        </p>
        <ApprovalCard
          {...commonProps}
          user={{
            name: "Interactive Demo",
            firstName: "Interactive",
            lastName: "Demo",
          }}
          date="2023-09-12"
          role="Reviewer"
          status="pending"
          // Remove viewRemarks to prevent showing edit/delete icons when canceling rich text editor
          viewRemarks={undefined}
          isExpanded={isExpanded}
          onExpandToggle={setIsExpanded}
          showApprovalDeclineButtons={{
            onApprove: () => alert("Approved with comment"),
            onDecline: () => alert("Declined with comment"),
            approveText: "Approve",
            declineText: "Decline",
            approveAriaLabel: "Approve this request",
            declineAriaLabel: "Decline this request",
            inputField: {
              placeholder: "Click here to add a detailed comment...",
              showRichTextEditor: showRichTextEditor,
              onShowRichTextEditor: () => {
                setShowRichTextEditor(true);
                setIsExpanded(true);
              },
              onHideRichTextEditor: () => {
                setShowRichTextEditor(false);
              },
              cancelText: "Cancel Comment",
              saveText: "Save Comment",
              onSave: () => {
                setShowRichTextEditor(false);
                alert("Comment saved!");
              },
              onCancel: () => {
                console.log("Cancelled rich text editing");
                setShowRichTextEditor(false);
                // Collapse the card when canceling as described in the story description
                setIsExpanded(false);
              },
              inputProps: {
                state: "default",
                helperText:
                  "Click to open rich text editor for detailed comments",
              },
            },
          }}
        />
      </div>
    );
  },
};

// Story to demonstrate hoverable control
export const HoverableControl: Story = {
  render: () => (
    <div
      style={{
        width: "800px",
        display: "flex",
        flexDirection: "column",
        gap: "20px",
      }}
    >
      <div>
        <h3 style={{ marginBottom: "8px" }}>Hoverable Card (Default)</h3>
        <p style={{ color: "#666", fontSize: "14px", marginBottom: "8px" }}>
          This card shows cursor pointer on hover and is clickable.
        </p>
        <ApprovalCard
          {...commonProps}
          user={{
            name: "Hoverable Card",
            firstName: "Hoverable",
            lastName: "Card",
          }}
          date="2023-09-12"
          role="Interactive"
          status="approved"
          isHoverable={true}
          viewRemarks={{
            ...commonProps.viewRemarks,
            content: "This card is hoverable and shows cursor pointer.",
          }}
        />
      </div>

      <div>
        <h3 style={{ marginBottom: "8px" }}>Non-Hoverable Card</h3>
        <p style={{ color: "#666", fontSize: "14px", marginBottom: "8px" }}>
          This card does not show cursor pointer and has no hover effects.
        </p>
        <ApprovalCard
          {...commonProps}
          user={{
            name: "Static Card",
            firstName: "Static",
            lastName: "Card",
          }}
          date="2023-09-12"
          role="Static"
          status="pending"
          isHoverable={false}
          viewRemarks={{
            ...commonProps.viewRemarks,
            content: "This card is not hoverable and shows default cursor.",
          }}
        />
      </div>
    </div>
  ),
};

// Story to demonstrate controllable edit/delete icons
export const ControllableEditDeleteIcons: Story = {
  render: () => (
    <div
      style={{
        width: "800px",
        display: "flex",
        flexDirection: "column",
        gap: "20px",
      }}
    >
      <div>
        <h3 style={{ marginBottom: "8px" }}>Show Edit Icon Only</h3>
        <ApprovalCard
          {...commonProps}
          user={{
            name: "Edit Only",
            firstName: "Edit",
            lastName: "Only",
          }}
          date="2023-09-12"
          role="Editor"
          status="approved"
          viewRemarks={{
            ...commonProps.viewRemarks,
            content: "This card shows only the edit icon.",
            showEditIcon: true,
            showDeleteIcon: false,
          }}
        />
      </div>

      <div>
        <h3 style={{ marginBottom: "8px" }}>Show Delete Icon Only</h3>
        <ApprovalCard
          {...commonProps}
          user={{
            name: "Delete Only",
            firstName: "Delete",
            lastName: "Only",
          }}
          date="2023-09-12"
          role="Moderator"
          status="rejected"
          viewRemarks={{
            ...commonProps.viewRemarks,
            content: "This card shows only the delete icon.",
            showEditIcon: false,
            showDeleteIcon: true,
          }}
        />
      </div>

      <div>
        <h3 style={{ marginBottom: "8px" }}>Hide Both Icons</h3>
        <ApprovalCard
          {...commonProps}
          user={{
            name: "No Icons",
            firstName: "No",
            lastName: "Icons",
          }}
          date="2023-09-12"
          role="Viewer"
          status="pending"
          viewRemarks={{
            ...commonProps.viewRemarks,
            content: "This card shows no edit or delete icons.",
            showEditIcon: false,
            showDeleteIcon: false,
          }}
        />
      </div>
    </div>
  ),
};

// Story to demonstrate edit mode with width control
export const EditModeWithWidthControl: Story = {
  args: {
    ...commonProps,
    user: {
      name: "Taylor Swift",
      firstName: "Taylor",
      lastName: "Swift",
    },
    date: "2023-09-12",
    role: "Editor",
    status: "pending",
    viewRemarks: {
      ...commonProps.viewRemarks,
      title: "Editable Remarks",
      content:
        "<p>This is a remark that can be edited with consistent width control.</p>",
      sanitize: true,
    },
  },
  render: (args) => (
    <div style={{ width: "800px", border: "1px dashed #ccc", padding: "8px" }}>
      <p style={{ marginBottom: "12px" }}>
        The approval card below maintains consistent width when switching to
        edit mode:
      </p>
      <ApprovalCard {...args} />
    </div>
  ),
};

// Story to demonstrate role alignment configuration
export const RoleAlignmentControl: Story = {
  render: () => (
    <div
      style={{
        width: "800px",
        display: "flex",
        flexDirection: "column",
        gap: "20px",
      }}
    >
      <div>
        <h3 style={{ marginBottom: "8px" }}>
          Default Role Positioning (Responsive)
        </h3>
        <p style={{ marginBottom: "8px", color: "#666", fontSize: "14px" }}>
          Default behavior with responsive margins.
        </p>
        <ApprovalCard
          {...commonProps}
          user={{
            name: "Default User",
            firstName: "Default",
            lastName: "User",
          }}
          date="2023-09-12"
          role="Manager"
          status="approved"
          viewRemarks={{
            ...commonProps.viewRemarks,
            content: "Default role positioning.",
          }}
        />
      </div>

      <div>
        <h3 style={{ marginBottom: "8px" }}>
          Fixed Width Role (120px, Left Aligned)
        </h3>
        <p style={{ marginBottom: "8px", color: "#666", fontSize: "14px" }}>
          Fixed width ensures consistent alignment across cards.
        </p>
        <ApprovalCard
          {...commonProps}
          user={{
            name: "Fixed Width User",
            firstName: "Fixed",
            lastName: "User",
          }}
          date="2023-09-12"
          role="Team Lead"
          status="pending"
          roleConfig={{
            fixedWidth: "120px",
            textAlign: "left",
          }}
          userConfig={{
            maxWidth: "200px",
            truncate: true,
          }}
          viewRemarks={{
            ...commonProps.viewRemarks,
            content: "Fixed width role positioning.",
          }}
        />
      </div>

      <div>
        <h3 style={{ marginBottom: "8px" }}>
          Fixed Width Role (150px, Center Aligned)
        </h3>
        <p style={{ marginBottom: "8px", color: "#666", fontSize: "14px" }}>
          Wider fixed width with center alignment.
        </p>
        <ApprovalCard
          {...commonProps}
          user={{
            name: "Center Aligned User",
            firstName: "Center",
            lastName: "User",
          }}
          date="2023-09-12"
          role="QA Engineer"
          status="rejected"
          roleConfig={{
            fixedWidth: "150px",
            textAlign: "center",
          }}
          userConfig={{
            maxWidth: "200px",
            truncate: true,
          }}
          viewRemarks={{
            ...commonProps.viewRemarks,
            content: "Center aligned role positioning.",
          }}
        />
      </div>

      <div>
        <h3 style={{ marginBottom: "8px" }}>Custom Role Styling</h3>
        <p style={{ marginBottom: "8px", color: "#666", fontSize: "14px" }}>
          Custom className for complete control over role styling.
        </p>
        <ApprovalCard
          {...commonProps}
          user={{
            name: "Custom Styled User",
            firstName: "Custom",
            lastName: "User",
          }}
          date="2023-09-12"
          role="Senior Dev"
          status="approved"
          roleConfig={{
            className:
              "ml-4 w-32 text-center bg-blue-100 border border-blue-300 rounded-md font-semibold",
          }}
          viewRemarks={{
            ...commonProps.viewRemarks,
            content: "Custom role styling.",
          }}
        />
      </div>
    </div>
  ),
};

// Story to demonstrate consistent alignment across multiple cards
export const ConsistentRoleAlignment: Story = {
  render: () => (
    <div
      style={{
        width: "800px",
        display: "flex",
        flexDirection: "column",
        gap: "16px",
      }}
    >
      <div>
        <h3 style={{ marginBottom: "12px" }}>
          Consistent Role Alignment Example
        </h3>
        <p style={{ marginBottom: "12px", color: "#666", fontSize: "14px" }}>
          All cards below use the same <code>roleConfig</code> and{" "}
          <code>userConfig</code> settings to ensure consistent positioning
          regardless of content length.
        </p>
      </div>

      {[
        { name: "John Doe", role: "Manager", status: "approved" as const },
        {
          name: "Jane Smith-Richardson",
          role: "Senior Software Engineer",
          status: "pending" as const,
        },
        { name: "Bob Johnson", role: "QA", status: "rejected" as const },
        {
          name: "Alice Williams-Brown-Taylor",
          role: "Product Owner and Team Lead",
          status: "approved" as const,
        },
        { name: "Charlie Brown", role: "DevOps", status: "pending" as const },
      ].map((person, index) => (
        <ApprovalCard
          key={index}
          {...commonProps}
          user={{
            name: person.name,
            firstName: person.name.split(" ")[0],
            lastName: person.name.split(" ")[1],
          }}
          date="2023-09-12"
          role={person.role}
          status={person.status}
          roleConfig={{
            fixedWidth: "180px",
            textAlign: "left",
          }}
          userConfig={{
            maxWidth: "200px",
            truncate: true,
          }}
          viewRemarks={{
            ...commonProps.viewRemarks,
            content: `This is a sample remark from ${person.name}.`,
          }}
        />
      ))}
    </div>
  ),
};

// Story to demonstrate user name width control
export const UserNameWidthControl: Story = {
  render: () => (
    <div
      style={{
        width: "800px",
        display: "flex",
        flexDirection: "column",
        gap: "20px",
      }}
    >
      <div>
        <h3 style={{ marginBottom: "8px" }}>User Name Width Control</h3>
        <p style={{ marginBottom: "8px", color: "#666", fontSize: "14px" }}>
          The <code>userConfig</code> prop controls how long user names are
          handled to prevent role displacement.
        </p>
      </div>

      <div>
        <h4 style={{ marginBottom: "8px" }}>Without Width Control (Default)</h4>
        <p style={{ marginBottom: "8px", color: "#666", fontSize: "14px" }}>
          Long names can push the role text to inconsistent positions.
        </p>
        <ApprovalCard
          {...commonProps}
          user={{
            name: "Alexander Benjamin Christopher Davidson",
            firstName: "Alexander",
            lastName: "Davidson",
          }}
          date="2023-09-12"
          role="Senior Software Engineer"
          status="approved"
          viewRemarks={{
            ...commonProps.viewRemarks,
            content: "Default behavior without width control.",
          }}
        />
      </div>

      <div>
        <h4 style={{ marginBottom: "8px" }}>With Width Control (200px max)</h4>
        <p style={{ marginBottom: "8px", color: "#666", fontSize: "14px" }}>
          Names are constrained to prevent role displacement, with ellipsis for
          overflow.
        </p>
        <ApprovalCard
          {...commonProps}
          user={{
            name: "Alexander Benjamin Christopher Davidson",
            firstName: "Alexander",
            lastName: "Davidson",
          }}
          date="2023-09-12"
          role="Senior Software Engineer"
          status="approved"
          userConfig={{
            maxWidth: "200px",
            truncate: true,
          }}
          roleConfig={{
            useFixedWidth: true,
            fixedWidth: "180px",
            textAlign: "left",
          }}
          viewRemarks={{
            ...commonProps.viewRemarks,
            content: "With userConfig width control.",
          }}
        />
      </div>

      <div>
        <h4 style={{ marginBottom: "8px" }}>
          Custom Width Control (150px max)
        </h4>
        <p style={{ marginBottom: "8px", color: "#666", fontSize: "14px" }}>
          Tighter width constraint for more compact layout.
        </p>
        <ApprovalCard
          {...commonProps}
          user={{
            name: "Alexander Benjamin Christopher Davidson",
            firstName: "Alexander",
            lastName: "Davidson",
          }}
          date="2023-09-12"
          role="Senior Software Engineer"
          status="pending"
          userConfig={{
            maxWidth: "150px",
            truncate: true,
            className: "border border-gray-200 rounded",
          }}
          roleConfig={{
            useFixedWidth: true,
            fixedWidth: "180px",
            textAlign: "left",
          }}
          viewRemarks={{
            ...commonProps.viewRemarks,
            content: "Custom userConfig width control.",
          }}
        />
      </div>
    </div>
  ),
};

// A special story to showcase all approval status types together
export const AllApprovalStatuses: Story = {
  render: () => (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "20px",
        width: "800px",
      }}
    >
      <div>
        <h3 style={{ marginBottom: "8px" }}>Pending Status with Status Chip</h3>
        <p style={{ marginBottom: "8px", color: "#666", fontSize: "14px" }}>
          When <code>showApprovalDeclineButtons</code> is not provided, the
          status chip is shown.
        </p>
        <ApprovalCard
          {...commonProps}
          user={{
            name: "John Reviewer",
            firstName: "John",
            lastName: "Reviewer",
          }}
          date="2023-09-11"
          role="Reviewer"
          status="pending"
          viewRemarks={{
            ...commonProps.viewRemarks,
            content: "This request is pending approval.",
          }}
        />
      </div>
      <div>
        <h3 style={{ marginBottom: "8px" }}>
          Pending Status with Approve/Decline Buttons
        </h3>
        <p style={{ marginBottom: "8px", color: "#666", fontSize: "14px" }}>
          When <code>showApprovalDeclineButtons</code> is provided, the buttons
          are shown instead of the status chip.
        </p>
        <ApprovalCard
          {...commonProps}
          user={{
            name: "Emma Reviewer",
            firstName: "Emma",
            lastName: "Reviewer",
          }}
          date="2023-09-11"
          role="Reviewer"
          status="pending"
          viewRemarks={{
            ...commonProps.viewRemarks,
            content: "This request is pending your approval.",
          }}
          showApprovalDeclineButtons={{
            onApprove: () => alert("Approved"),
            onDecline: () => alert("Declined"),
            approveText: "Approve",
            declineText: "Decline",
            approveAriaLabel: "Approve this request",
            declineAriaLabel: "Decline this request",
          }}
        />
      </div>
      <div>
        <h3 style={{ marginBottom: "8px" }}>
          Approved Status with Status Chip
        </h3>
        <p style={{ marginBottom: "8px", color: "#666", fontSize: "14px" }}>
          The approved status is shown with a checkmark icon in the status chip.
        </p>
        <ApprovalCard
          {...commonProps}
          user={{
            name: "Jane Approver",
            firstName: "Jane",
            lastName: "Approver",
          }}
          date="2023-09-10"
          role="Manager"
          status="approved"
          viewRemarks={{
            ...commonProps.viewRemarks,
            content: "I've reviewed and approved this request.",
          }}
        />
      </div>
      <div>
        <h3 style={{ marginBottom: "8px" }}>
          Rejected Status with Status Chip
        </h3>
        <p style={{ marginBottom: "8px", color: "#666", fontSize: "14px" }}>
          The rejected status is shown with a close (X) icon in the status chip.
        </p>
        <ApprovalCard
          {...commonProps}
          user={{
            name: "Mike Reviewer",
            firstName: "Mike",
            lastName: "Reviewer",
          }}
          date="2023-09-09"
          role="Senior Manager"
          status="rejected"
          viewRemarks={{
            ...commonProps.viewRemarks,
            content: "This request does not meet our requirements.",
          }}
        />
      </div>
    </div>
  ),
};

// Story to demonstrate controlled expansion
export const ControlledExpansion: Story = {
  render: () => {
    const [expanded, setExpanded] = React.useState(true);

    return (
      <div style={{ width: "800px" }}>
        <h3 style={{ marginBottom: "12px" }}>Controlled Expansion State</h3>
        <p style={{ marginBottom: "12px", color: "#666", fontSize: "14px" }}>
          This example demonstrates controlling the expansion state from outside
          the component.
        </p>

        <div style={{ marginBottom: "12px" }}>
          <button
            onClick={() => setExpanded(!expanded)}
            style={{
              padding: "8px 12px",
              backgroundColor: "#2A61A0",
              color: "white",
              border: "none",
              borderRadius: "4px",
              cursor: "pointer",
            }}
          >
            {expanded ? "Collapse Card" : "Expand Card"}
          </button>
        </div>

        <ApprovalCard
          {...commonProps}
          user={{
            name: "Control Example",
            firstName: "Control",
            lastName: "Example",
          }}
          date="2023-09-12"
          role="Reviewer"
          status="approved"
          viewRemarks={{
            ...commonProps.viewRemarks,
            content:
              "This approval card's expanded state is controlled externally.",
          }}
          isExpanded={expanded}
          onExpandToggle={setExpanded}
        />
      </div>
    );
  },
};

// Story to demonstrate HTML sanitization options
export const HtmlSanitizationOptions: Story = {
  render: () => {
    // Example content with potential XSS
    const potentialXssContent = `
      <p>This is a simple remark with <strong>formatting</strong> and <a href="https://example.com">a link</a>.</p>
      <p><script>alert('XSS attempt')</script> This script tag would be removed by DOMPurify.</p>
    `;

    return (
      <div style={{ width: "800px" }}>
        <h3 style={{ marginBottom: "12px" }}>HTML Content Sanitization</h3>
        <p style={{ marginBottom: "12px", color: "#666", fontSize: "14px" }}>
          The component sanitizes HTML content by default. The examples below
          show sanitized vs. unsanitized content.
        </p>

        <div
          style={{
            marginBottom: "24px",
            padding: "12px",
            border: "1px solid #e2e8f0",
          }}
        >
          <h4 style={{ marginBottom: "8px", color: "#166534" }}>
            ✓ Safe: With Sanitization (Default)
          </h4>
          <p style={{ marginBottom: "8px", color: "#666", fontSize: "14px" }}>
            Sanitization enabled - unsafe content is removed.
          </p>
          <ApprovalCard
            {...commonProps}
            user={{
              name: "Sanitized Example",
              firstName: "Sanitized",
              lastName: "Example",
            }}
            date="2023-09-12"
            role="Security"
            status="approved"
            viewRemarks={{
              ...commonProps.viewRemarks,
              title: "Sanitized Content",
              content: potentialXssContent,
              sanitize: true, // Explicit, but this is the default
            }}
          />
        </div>

        <div
          style={{
            marginBottom: "24px",
            padding: "12px",
            border: "1px solid #fee2e2",
            backgroundColor: "#fef2f2",
          }}
        >
          <h4 style={{ marginBottom: "8px", color: "#b91c1c" }}>
            ⚠️ Risk: Without Sanitization
          </h4>
          <p
            style={{ marginBottom: "8px", color: "#b91c1c", fontSize: "14px" }}
          >
            <strong>SECURITY RISK:</strong> Raw HTML is rendered without
            sanitization.
          </p>
          <ApprovalCard
            {...commonProps}
            user={{
              name: "Unsanitized Example",
              firstName: "Unsanitized",
              lastName: "Example",
            }}
            date="2023-09-12"
            role="Risk Demo"
            status="rejected"
            viewRemarks={{
              ...commonProps.viewRemarks,
              title: "Unsanitized Content (RISK!)",
              content: potentialXssContent,
              sanitize: false, // Explicitly disable sanitization (not recommended)
            }}
          />
        </div>
      </div>
    );
  },
};

export const WithRemovedUser: Story = createApprovalCardStory(
  "WithRemovedUser",
  {
    user: {
      name: "Jane Smith",
      firstName: "Jane",
      lastName: "Smith",
      userStatus: "(Removed)",
    },
    date: "2023-09-10",
    role: "Project Manager",
    status: "approved",
    viewRemarks: {
      ...commonProps.viewRemarks,
      content: "Approved before account was removed.",
    },
  },
);

export const WithDeletedUser: Story = createApprovalCardStory(
  "WithDeletedUser",
  {
    user: {
      name: "",
      userStatus: "Deleted User",
    },
    date: "2023-09-08",
    role: "Reviewer",
    status: "approved",
    viewRemarks: {
      ...commonProps.viewRemarks,
      content: "Approved before account was deleted.",
    },
  },
);

// Story to demonstrate behavior without props
export const NoDefaultsRequiredProps: Story = {
  render: () => (
    <div style={{ width: "800px" }}>
      <h3 style={{ marginBottom: "12px" }}>
        ApprovalCard with Required Props Only
      </h3>
      <p style={{ marginBottom: "12px", color: "#666", fontSize: "14px" }}>
        This example shows the ApprovalCard with only the required props
        provided. All text content and behaviors are controlled through props,
        with no hardcoded defaults.
      </p>
      <ApprovalCard
        user={{
          name: "Minimal Example",
          firstName: "Minimal",
          lastName: "Example",
        }}
        date="2023-09-12"
        role="Reviewer"
        status="pending"
        viewRemarks={{
          title: "Custom Remarks",
          content: "This is a minimal example.",
          sanitize: true,
          editAriaLabel: "Edit the remark",
          deleteAriaLabel: "Delete the remark",
          onDelete: () => {
            if (window.confirm("Do you want to delete this remark?")) {
              console.log("Delete action would happen here");
            }
          },
        }}
        a11yLabels={{
          roleLabel: "User Role",
          statusLabel: "Current Status",
          avatarLabel: "User Profile Picture",
          dateLabel: "Approval Date",
          accordionLabel: "Toggle Remarks Section",
          remarksTitle: "Comment",
        }}
        statusLabels={{
          approved: "Confirmed",
          pending: "In Review",
          rejected: "Denied",
        }}
        cancelSaveButtons={{
          onCancel: () => {},
          onSave: () => {},
          cancelText: "Discard",
          saveText: "Submit",
          cancelAriaLabel: "Discard your changes",
          saveAriaLabel: "Submit your changes",
        }}
        textEditorProps={{
          setContent: () => {},
          onImageUpload: async (file: File) => Promise.resolve(""),
          onFileUpload: async (file: File) => Promise.resolve(""),
          showToolbar: true,
          editable: true,
        }}
      />
    </div>
  ),
};
