import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import RichTextEditor, { ColorOption } from "./RichTextEditor";
import { fn } from "storybook/test";
import { MentionItem } from "./MentionSuggestions";
import { storyPhotos } from "../../../assets/stories";

// Sample mention data for stories
const sampleMentionSuggestions: MentionItem[] = [
  {
    id: "1",
    label: "John Doe",
    email: "john.doe@example.com",
  },
  {
    id: "2",
    label: "Jane Smith",
    email: "jane.smith@example.com",
  },
  {
    id: "3",
    label: "Mike Johnson",
    email: "mike.johnson@example.com",
  },
  {
    id: "4",
    label: "Sarah Wilson",
    email: "sarah.wilson@example.com",
  },
  {
    id: "5",
    label: "David Brown",
    email: "david.brown@example.com",
  },
];

// Sample image upload handler for stories
const sampleImageUpload = async (file: File): Promise<string> => {
  // Simulate uploading to a server
  console.log(
    "📤 Uploading image:",
    file.name,
    `(${(file.size / 1024).toFixed(1)}KB)`,
  );

  // Simulate realistic upload delay based on file size
  const uploadTime = Math.min(Math.max(file.size / 1024 / 10, 500), 3000);
  await new Promise((resolve) => setTimeout(resolve, uploadTime));

  // Simulate random upload failure (5% chance)
  if (Math.random() < 0.05) {
    throw new Error("Upload failed: Server temporarily unavailable");
  }

  // Return a local placeholder image URL
  const mockUrl = storyPhotos[Math.floor(Math.random() * storyPhotos.length)];

  console.log("✅ Image uploaded successfully:", mockUrl);
  return mockUrl;

  // Real implementation example:
  // const formData = new FormData();
  // formData.append('image', file);
  // const response = await fetch('/api/upload-image', {
  //   method: 'POST',
  //   body: formData,
  // });
  // if (!response.ok) throw new Error('Upload failed');
  // const data = await response.json();
  // return data.imageUrl;
};

// Sample file upload handler for stories (supports all file types including videos)
const sampleFileUpload = async (file: File): Promise<string> => {
  // Simulate uploading to a server
  const fileType = file.type.startsWith("video/")
    ? "🎥 video"
    : file.type.startsWith("image/")
      ? "🖼️ image"
      : "📎 file";

  console.log(
    `� Uploading ${fileType}:`,
    file.name,
    `(${(file.size / 1024).toFixed(1)}KB)`,
  );

  // Simulate realistic upload delay based on file size
  const uploadTime = Math.min(Math.max(file.size / 1024 / 10, 500), 3000);
  await new Promise((resolve) => setTimeout(resolve, uploadTime));

  // Simulate random upload failure (5% chance)
  if (Math.random() < 0.05) {
    throw new Error("Upload failed: Server temporarily unavailable");
  }

  // Return a mock URL based on file type
  let mockUrl: string;

  if (file.type.startsWith("video/")) {
    // Mock video URLs for demo (these point to sample videos)
    const videoSamples = [
      "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
      "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
      "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
    ];
    mockUrl = videoSamples[Math.floor(Math.random() * videoSamples.length)];
  } else {
    mockUrl = `https://example.com/files/${encodeURIComponent(file.name)}`;
  }

  console.log(`✅ ${fileType} uploaded successfully:`, mockUrl);
  return mockUrl;

  // Real implementation example:
  // const formData = new FormData();
  // formData.append('file', file);
  // const response = await fetch('/api/upload-file', {
  //   method: 'POST',
  //   body: formData,
  // });
  // if (!response.ok) throw new Error('Upload failed');
  // const data = await response.json();
  // return data.fileUrl;
};

const sampleColors: ColorOption[] = [
  // First row
  { id: "black", name: "Black", value: "black", color: "#404040" }, // neutral-700
  { id: "blue", name: "Blue", value: "blue", color: "#0369a1" }, // sky-700
  { id: "green", name: "Green", value: "green", color: "#15803d" }, // green-700
  { id: "yellow", name: "Yellow", value: "yellow", color: "#a16207" }, // amber-700
  { id: "red", name: "Red", value: "red", color: "#b91c1c" }, // red-700
  { id: "purple", name: "Purple", value: "purple", color: "#7c3aed" }, // purple-700
  // Second row
  { id: "gray", name: "Gray", value: "gray", color: "#6b7280" }, // neutral-500
  {
    id: "light-blue",
    name: "Light Blue",
    value: "light-blue",
    color: "#0ea5e9",
  }, // sky-500
  {
    id: "light-green",
    name: "Light Green",
    value: "light-green",
    color: "#22c55e",
  }, // green-500
  { id: "orange", name: "Orange", value: "orange", color: "#f59e0b" }, // amber-500
  { id: "light-red", name: "Light Red", value: "light-red", color: "#ef4444" }, // red-500
  {
    id: "light-purple",
    name: "Light Purple",
    value: "light-purple",
    color: "#8b5cf6",
  }, // purple-500
];

// Sample texts for stories
const sampleTexts = {
  bold: "Bold",
  italic: "Italic",
  underline: "Underline",
  strikethrough: "Strikethrough",
  removeLink: "Remove Link",
  addLink: "Add Link",
  codeBlock: "Code Block",
  fontColor: "Font Color",
  bulletList: "Bullet List",
  orderedList: "Ordered List",
  taskList: "Task List",
  attach: "Attach",
  image: "Image",
  mention: "Mention",
  insertTable: "Insert Table",
  inlineCode: "Inline Code",
  colorPickerAriaLabel: "Color picker",
  linkDialog: {
    urlLabel: "URL",
    linkTextLabel: "Link Text (Optional)",
    urlPlaceholder: "https://example.com",
    linkTextPlaceholder: "Link display text",
    cancelButton: "Cancel",
    addButton: "Add Link",
    updateButton: "Update Link",
  },
};

const meta: Meta<typeof RichTextEditor> = {
  title: "Components/Organisms/RichTextEditor",
  component: RichTextEditor,
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "A comprehensive rich text editor built with TipTap that supports formatting, lists, tables, colors, mentions, and more. Perfect for creating and editing rich content with a beautiful toolbar interface. Features include bold, italic, underline, strikethrough, headings, lists, task lists, tables, code blocks, customizable color picker, links, and @ mentions.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    initialContent: {
      control: { type: "text" },
      description: "Initial HTML content for the editor",
      table: {
        type: { summary: "string" },
        defaultValue: { summary: '""' },
      },
    },
    setContent: {
      action: "content-changed",
      description: "Callback function to set the HTML content",
      table: {
        type: { summary: "(html: string) => void" },
      },
    },
    placeholder: {
      control: { type: "text" },
      description: "Placeholder text shown when editor is empty",
      table: {
        type: { summary: "string" },
        defaultValue: { summary: '"Start typing..."' },
      },
    },
    editable: {
      control: { type: "boolean" },
      description: "Whether the editor content can be modified",
      table: {
        type: { summary: "boolean" },
        defaultValue: { summary: "true" },
      },
    },
    height: {
      control: { type: "select" },
      options: ["h-32", "h-40", "h-52", "h-64", "h-80", "h-96"],
      description:
        "Height of the editor (Tailwind CSS classes). Note: When using minHeight/maxHeight, this serves as fallback.",
      table: {
        type: { summary: "string" },
        defaultValue: { summary: '"h-52"' },
      },
    },
    minHeight: {
      control: { type: "text" },
      description:
        "Minimum height of the editor (CSS units like '80px', '5rem'). Enables dynamic height when set.",
      table: {
        type: { summary: "string" },
        defaultValue: { summary: "undefined" },
      },
    },
    maxHeight: {
      control: { type: "text" },
      description:
        "Maximum height of the editor (CSS units like '300px', '20rem'). Content becomes scrollable beyond this height.",
      table: {
        type: { summary: "string" },
        defaultValue: { summary: "undefined" },
      },
    },
    showToolbar: {
      control: { type: "boolean" },
      description: "Whether to display the formatting toolbar",
      table: {
        type: { summary: "boolean" },
        defaultValue: { summary: "true" },
      },
    },
    className: {
      control: { type: "text" },
      description: "Additional CSS classes for the editor container",
      table: {
        type: { summary: "string" },
        defaultValue: { summary: '""' },
      },
    },
    mentionSuggestions: {
      control: { type: "object" },
      description: "Array of mention suggestions for @ mentions",
      table: {
        type: { summary: "MentionItem[]" },
        defaultValue: { summary: "[]" },
      },
    },
    mentionPopupWidth: {
      control: { type: "select" },
      options: ["w-60", "w-72", "w-80", "w-96", "w-[400px]", "w-[500px]"],
      description: "Width of the mention suggestions popup",
      table: {
        type: { summary: "string" },
        defaultValue: { summary: '"w-80"' },
      },
    },
    colors: {
      control: { type: "object" },
      description: "Array of color options for the color picker",
      table: {
        type: { summary: "ColorOption[]" },
        defaultValue: { summary: "[]" },
      },
    },
    onImageUpload: {
      description:
        "Required function to handle image uploads. Should return a promise that resolves to the image URL",
      table: {
        type: { summary: "(file: File) => Promise<string>" },
        defaultValue: { summary: "required" },
      },
    },
    onFileUpload: {
      description:
        "Required function to handle file uploads (including videos, documents, etc.). Should return a promise that resolves to the file URL. Videos will be displayed with an in-editor player.",
      table: {
        type: { summary: "(file: File) => Promise<string>" },
        defaultValue: { summary: "required" },
      },
    },
    onFileLimitExceeded: {
      description:
        "Optional callback function triggered when a file exceeds the maximum size limit. Allows custom handling of file size violations.",
      table: {
        type: { summary: "(file: File, maxSizeInMB: number) => void" },
        defaultValue: { summary: "undefined" },
      },
    },
    maxFileSizeInMB: {
      control: { type: "number", min: 1, max: 100, step: 1 },
      description:
        "Maximum file size allowed in megabytes. Files exceeding this limit will trigger the onFileLimitExceeded callback if provided.",
      table: {
        type: { summary: "number" },
        defaultValue: { summary: "10" },
      },
    },
  },
  args: {
    setContent: fn(),
    mentionSuggestions: sampleMentionSuggestions,
    colors: sampleColors,
    onImageUpload: sampleImageUpload,
    onFileUpload: sampleFileUpload,
    texts: sampleTexts,
  },
};

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    placeholder: "Start typing your content here...",
    height: "260px",
    minHeight: "260px",
    showToolbar: true,
    editable: true,
    mentionSuggestions: sampleMentionSuggestions,
    colors: sampleColors,
    texts: sampleTexts,
  },
};

export const WithInitialContent: Story = {
  args: {
    initialContent: `
      <h1>Welcome to Rich Text Editor</h1>
      <p>This is a <strong>rich text editor</strong> with <em>formatting</em> capabilities.</p>
      <ul>
        <li>Bullet lists</li>
        <li>Bold and italic text</li>
        <li><code>Inline code</code></li>
      </ul>
      <ol>
        <li>Numbered lists</li>
        <li>Tables and more</li>
      </ol>
    `,
    placeholder: "Start typing...",
    height: "h-64",
    minHeight: "260px",
    showToolbar: true,
    editable: true,
    mentionSuggestions: sampleMentionSuggestions,
    colors: sampleColors,
    texts: sampleTexts,
  },
};

export const ReadOnly: Story = {
  args: {
    initialContent: `
      <h2>Read-Only Content</h2>
      <p>This editor is in <strong>read-only mode</strong>. You cannot edit the content.</p>
      <blockquote>
        <p>Perfect for displaying formatted content without allowing modifications.</p>
      </blockquote>
    `,
    editable: false,
    height: "h-52",
    minHeight: "260px",
    showToolbar: false,
    texts: sampleTexts,
  },
};

export const WithoutToolbar: Story = {
  args: {
    initialContent: `
      <p>This editor has the toolbar hidden. Great for simple text input scenarios.</p>
    `,
    placeholder: "Type here without formatting options...",
    height: "h-40",
    minHeight: "260px",
    showToolbar: false,
    editable: true,
    texts: sampleTexts,
  },
};

export const LargeEditor: Story = {
  args: {
    placeholder: "Large editor for extensive content creation...",
    height: "h-96",
    minHeight: "260px",
    showToolbar: true,
    editable: true,
    texts: sampleTexts,
  },
};

export const WithCustomClass: Story = {
  args: {
    initialContent: `
      <p>This editor has custom styling applied.</p>
    `,
    placeholder: "Type here...",
    height: "h-52",
    minHeight: "260px",
    showToolbar: true,
    editable: true,
    className: "shadow-lg ring-2 ring-blue-500 ring-opacity-50",
    texts: sampleTexts,
  },
};

export const WithTable: Story = {
  args: {
    initialContent: `
      <h3>Sample Table</h3>
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Role</th>
            <th>Department</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>John Doe</td>
            <td>Developer</td>
            <td>Engineering</td>
          </tr>
          <tr>
            <td>Jane Smith</td>
            <td>Designer</td>
            <td>Product</td>
          </tr>
        </tbody>
      </table>
      <p>Use the table button in the toolbar to create more tables.</p>
    `,
    height: "h-80",
    minHeight: "260px",
    showToolbar: true,
    editable: true,
    texts: sampleTexts,
  },
};

export const WithTaskList: Story = {
  args: {
    initialContent: `
      <h3>Project Tasks</h3>
      <ul data-type="taskList">
        <li data-type="taskItem" data-checked="true">Complete project setup</li>
        <li data-type="taskItem" data-checked="true">Design user interface</li>
        <li data-type="taskItem" data-checked="false">Implement backend API</li>
        <li data-type="taskItem" data-checked="false">Write tests</li>
        <li data-type="taskItem" data-checked="false">Deploy to production</li>
      </ul>
      <p>Click the checkbox icon in the toolbar to create task lists.</p>
    `,
    height: "h-64",
    minHeight: "260px",
    showToolbar: true,
    editable: true,
    texts: sampleTexts,
  },
};

export const WithCodeBlocks: Story = {
  args: {
    initialContent: `
      <h3>Code Example</h3>
      <p>Here's a simple JavaScript function:</p>
      <pre><code>function greet(name) {
  return \`Hello, \${name}!\`;
}

console.log(greet('World'));</code></pre>
      <p>You can also use <code>inline code</code> for shorter snippets.</p>
    `,
    height: "h-80",
    minHeight: "260px",
    showToolbar: true,
    editable: true,
    texts: sampleTexts,
  },
};

export const WithImageUpload: Story = {
  args: {
    initialContent: `
      <h3>Image Upload Example</h3>
      <p>Click the image button in the toolbar to upload images. Images will be uploaded to your server and inserted into the editor.</p>
      <p>Once uploaded, you can click on an image to select it and resize it by dragging the corners.</p>
    `,
    placeholder: "Try uploading an image using the toolbar...",
    height: "h-64",
    minHeight: "260px",
    showToolbar: true,
    editable: true,
    onImageUpload: sampleImageUpload,
    onFileUpload: sampleFileUpload,
    texts: sampleTexts,
  },
};

export const WithMentions: Story = {
  args: {
    initialContent: `
      <h3>Mentions Example</h3>
      <p>Try typing @ to mention someone:</p>
      <p>Hello <span data-type="mention" data-id="1" data-label="John Doe">@John Doe</span>, can you review this document?</p>
      <p>Feel free to mention <span data-type="mention" data-id="2" data-label="Jane Smith">@Jane Smith</span> or others in your team.</p>
    `,
    placeholder: "Type @ to mention someone...",
    height: "h-52",
    minHeight: "260px",
    showToolbar: true,
    editable: true,
    mentionSuggestions: sampleMentionSuggestions,
    texts: sampleTexts,
  },
};

export const Interactive: Story = {
  args: {
    placeholder:
      "Try all the formatting options in the toolbar above! Type @ to mention someone...",
    height: "h-64",
    minHeight: "260px",
    showToolbar: true,
    editable: true,
    mentionSuggestions: sampleMentionSuggestions,
    colors: sampleColors,
    texts: sampleTexts,
  },
  render: (args) => {
    const [content, setContent] = React.useState("");

    return (
      <div className="space-y-4">
        <RichTextEditor
          {...args}
          mentionSuggestions={sampleMentionSuggestions}
          texts={sampleTexts}
          setContent={(html) => {
            setContent(html);
          }}
        />
        <div className="mt-4 rounded-lg bg-gray-50 p-4">
          <h4 className="mb-2 font-semibold">Generated HTML:</h4>
          <pre className="max-h-32 overflow-auto rounded border bg-white p-2 text-xs">
            {content || "No content yet..."}
          </pre>
        </div>
      </div>
    );
  },
};

export const WithCustomMentionWidth: Story = {
  args: {
    initialContent: `
      <h3>Custom Mention Popup Width</h3>
      <p>This example shows a wider mention popup for better readability of longer names and email addresses.</p>
      <p>Try typing @ to see the wider mention suggestions popup.</p>
    `,
    placeholder: "Type @ to see the custom width popup...",
    height: "h-52",
    minHeight: "260px",
    showToolbar: true,
    editable: true,
    mentionSuggestions: [
      ...sampleMentionSuggestions,
      {
        id: "6",
        label: "Alexander Montgomery-Williams",
        email: "alexander.montgomery-williams@verylongcompanyname.com",
      },
      {
        id: "7",
        label: "Elizabeth Catherine Richardson-Smith",
        email: "elizabeth.catherine@anotherverylongcompany.co.uk",
      },
    ],
    mentionPopupWidth: "w-96",
    colors: sampleColors,
    texts: sampleTexts,
  },
};

export const WithCustomColors: Story = {
  args: {
    initialContent: `
      <h3>Custom Color Palette</h3>
      <p>This editor uses a custom set of colors. Try clicking the color button (A with dropdown arrow) in the toolbar to see the custom colors.</p>
      <p>You can apply <span style="color: #FF6B6B">custom</span> <span style="color: #4ECDC4">colors</span> to your text!</p>
    `,
    placeholder: "Try the color picker with custom colors...",
    height: "h-52",
    minHeight: "260px",
    showToolbar: true,
    editable: true,
    mentionSuggestions: sampleMentionSuggestions,
    colors: [
      { id: "coral", name: "Coral", value: "coral", color: "#FF6B6B" },
      {
        id: "turquoise",
        name: "Turquoise",
        value: "turquoise",
        color: "#4ECDC4",
      },
      { id: "gold", name: "Gold", value: "gold", color: "#FFD93D" },
      { id: "lavender", name: "Lavender", value: "lavender", color: "#A8E6CF" },
      { id: "rose", name: "Rose", value: "rose", color: "#FF8B94" },
      { id: "sage", name: "Sage", value: "sage", color: "#88C999" },
      {
        id: "periwinkle",
        name: "Periwinkle",
        value: "periwinkle",
        color: "#C7CEEA",
      },
      { id: "peach", name: "Peach", value: "peach", color: "#FFB3BA" },
    ],
    texts: sampleTexts,
  },
};

export const WithoutColors: Story = {
  args: {
    initialContent: `
      <h3>No Color Picker</h3>
      <p>This editor has no colors provided, so it will show default colors in the color picker.</p>
    `,
    placeholder: "The color picker will show default colors...",
    height: "h-52",
    minHeight: "260px",
    showToolbar: true,
    editable: true,
    mentionSuggestions: sampleMentionSuggestions,
    colors: [],
    texts: sampleTexts,
  },
};

export const WithMinimalColors: Story = {
  args: {
    initialContent: `
      <h3>Minimal Color Set</h3>
      <p>This editor has only a few color options available.</p>
      <p>Try using the <span style="color: #DC2626">red</span>, <span style="color: #16A34A">green</span>, or <span style="color: #2563EB">blue</span> colors!</p>
    `,
    placeholder: "Try the limited color palette...",
    height: "h-52",
    minHeight: "260px",
    showToolbar: true,
    editable: true,
    mentionSuggestions: sampleMentionSuggestions,
    colors: [
      { id: "red", name: "Red", value: "red", color: "#DC2626" },
      { id: "green", name: "Green", value: "green", color: "#16A34A" },
      { id: "blue", name: "Blue", value: "blue", color: "#2563EB" },
    ],
    texts: sampleTexts,
  },
};

export const ComprehensiveDemo: Story = {
  args: {
    initialContent: `
      <h1>🎯 RichTextEditor Comprehensive Demo</h1>
      
      <h2>Text Formatting</h2>
      <p>This editor supports <strong>bold text</strong>, <em>italic text</em>, <u>underlined text</u>, and <s>strikethrough text</s>.</p>
      <p>You can also apply <span style="color: #8B5CF6">colors</span> to make your <span style="color: #EF4444">text</span> more <span style="color: #10B981">vibrant</span>!</p>
      
      <h3>Headings</h3>
      <p>You can create headings from H1 to H5:</p>
      <h4>This is H4</h4>
      <h5>This is H5</h5>
      
      <h2>Lists</h2>
      <h3>Bullet Lists</h3>
      <ul>
        <li>First item</li>
        <li>Second item with <strong>bold text</strong></li>
        <li>Third item with <code>inline code</code></li>
      </ul>
      
      <h3>Numbered Lists</h3>
      <ol>
        <li>First numbered item</li>
        <li>Second numbered item</li>
        <li>Third numbered item</li>
      </ol>
      
      <h3>Task Lists</h3>
      <ul data-type="taskList">
        <li data-type="taskItem" data-checked="true">✅ Completed task</li>
        <li data-type="taskItem" data-checked="false">⏳ Pending task</li>
        <li data-type="taskItem" data-checked="false">📝 Another task to do</li>
      </ul>
      
      <h2>Code Blocks</h2>
      <p>Inline code: <code>const greeting = 'Hello World!';</code></p>
      
      <p>Code blocks for longer snippets:</p>
      <pre><code>function calculateTotal(items) {
  return items.reduce((sum, item) => {
    return sum + item.price;
  }, 0);
}

// Usage example
const items = [
  { name: 'Item 1', price: 10 },
  { name: 'Item 2', price: 25 }
];

console.log(calculateTotal(items)); // 35</code></pre>
      
      <h2>Tables</h2>
      <table>
        <thead>
          <tr>
            <th>Feature</th>
            <th>Status</th>
            <th>Priority</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Text Formatting</td>
            <td>✅ Complete</td>
            <td>High</td>
          </tr>
          <tr>
            <td>Tables</td>
            <td>✅ Complete</td>
            <td>Medium</td>
          </tr>
          <tr>
            <td>Mentions</td>
            <td>✅ Complete</td>
            <td>High</td>
          </tr>
        </tbody>
      </table>
      
      <h2>Mentions</h2>
      <p>You can mention team members: <span data-type="mention" data-id="1" data-label="John Doe">@John Doe</span>, <span data-type="mention" data-id="2" data-label="Jane Smith">@Jane Smith</span></p>
      <p>Type @ to see mention suggestions!</p>
      
      <h2>Blockquotes</h2>
      <blockquote>
        <p>"The best way to predict the future is to invent it." - Alan Kay</p>
      </blockquote>
      
      <p><strong>Try out all the features using the toolbar above!</strong> 🚀</p>
    `,
    placeholder: "Start creating amazing content...",
    height: "h-96",
    minHeight: "260px",
    showToolbar: true,
    editable: true,
    mentionSuggestions: sampleMentionSuggestions,
    className: "shadow-lg",
    colors: sampleColors,
    texts: sampleTexts,
  },
};

export const FormIntegrationExample: Story = {
  render: (args) => {
    const [content, setContent] = React.useState("");
    const [isSubmitting, setIsSubmitting] = React.useState(false);
    const [submittedContent, setSubmittedContent] = React.useState("");

    const handleSubmit = () => {
      setIsSubmitting(true);
      // Simulate API call
      setTimeout(() => {
        setSubmittedContent(content);
        setIsSubmitting(false);
        setContent(""); // Clear the editor
      }, 1000);
    };

    const handleReset = () => {
      setContent("");
      setSubmittedContent("");
    };

    return (
      <div className="space-y-4">
        <div className="rounded-lg border border-gray-200 p-4">
          <h3 className="mb-4 text-lg font-semibold">Create New Post</h3>

          <RichTextEditor
            {...args}
            initialContent={content}
            setContent={(html) => {
              setContent(html);
            }}
            mentionSuggestions={sampleMentionSuggestions}
            colors={sampleColors}
            texts={sampleTexts}
            placeholder="Write your post content here..."
            height="h-64"
            minHeight="260px"
          />

          <div className="mt-4 flex gap-2">
            <button
              onClick={handleSubmit}
              disabled={!content.trim() || isSubmitting}
              className="rounded bg-blue-500 px-4 py-2 text-white hover:bg-blue-600 disabled:opacity-50"
            >
              {isSubmitting ? "Publishing..." : "Publish Post"}
            </button>
            <button
              onClick={handleReset}
              className="rounded border border-gray-300 px-4 py-2 text-gray-700 hover:bg-gray-50"
            >
              Reset
            </button>
          </div>
        </div>

        {submittedContent && (
          <div className="rounded-lg border border-green-200 bg-green-50 p-4">
            <h4 className="mb-2 text-lg font-semibold text-green-800">
              Published Content:
            </h4>
            <div
              className="prose max-w-none"
              dangerouslySetInnerHTML={{ __html: submittedContent }}
            />
          </div>
        )}
      </div>
    );
  },
  args: {
    mentionSuggestions: sampleMentionSuggestions,
    colors: sampleColors,
    texts: sampleTexts,
  },
  parameters: {
    docs: {
      description: {
        story:
          "Example of integrating the RichTextEditor with a form. Shows content management, submission handling, and reset functionality.",
      },
    },
  },
};

export const WithHTMLPreview: Story = {
  args: {
    placeholder: "Start typing to see the HTML output below...",
    height: "h-52",
    minHeight: "260px",
    showToolbar: true,
    editable: true,
    mentionSuggestions: sampleMentionSuggestions,
    colors: sampleColors,
    texts: sampleTexts,
  },
  render: (args) => {
    const [htmlContent, setHtmlContent] = React.useState("");

    return (
      <div className="space-y-4">
        <div className="rounded-lg border border-gray-200 p-4">
          <h3 className="mb-4 text-lg font-semibold">Rich Text Editor</h3>
          <RichTextEditor
            {...args}
            setContent={(html) => {
              setHtmlContent(html);
            }}
          />
        </div>

        <div className="rounded-lg border border-blue-200 bg-blue-50 p-4">
          <h4 className="text-md mb-2 font-semibold text-blue-800">
            Generated HTML Content:
          </h4>
          <div className="rounded border bg-white p-3">
            <pre className="max-h-64 overflow-auto text-sm">
              <code className="language-html">{htmlContent || "<p></p>"}</code>
            </pre>
          </div>
        </div>

        <div className="rounded-lg border border-green-200 bg-green-50 p-4">
          <h4 className="text-md mb-2 font-semibold text-green-800">
            Rendered HTML Preview:
          </h4>
          <div
            className="prose max-w-none rounded border bg-white p-3"
            dangerouslySetInnerHTML={{
              __html: htmlContent || "<p><em>No content yet...</em></p>",
            }}
          />
        </div>
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story:
          "This story shows the HTML content generated by the editor in real-time. You can see both the raw HTML code and how it renders. Perfect for debugging and understanding the editor's output format.",
      },
    },
  },
};

export const DynamicHeight: Story = {
  args: {
    placeholder: "Start typing to see the editor grow...",
    minHeight: "80px",
    maxHeight: "300px",
    setContent: fn(),
    mentionSuggestions: sampleMentionSuggestions,
    colors: sampleColors,
    texts: {
      bold: "Bold",
      italic: "Italic",
      underline: "Underline",
      strikethrough: "Strikethrough",
      removeLink: "Remove Link",
      addLink: "Add Link",
      codeBlock: "Code Block",
      fontColor: "Font Color",
      bulletList: "Bullet List",
      orderedList: "Ordered List",
      taskList: "Task List",
      attach: "Attach",
      image: "Image",
      mention: "Mention",
      insertTable: "Insert Table",
      inlineCode: "Inline Code",
      colorPickerAriaLabel: "Choose color",
      linkDialog: {
        urlLabel: "URL",
        linkTextLabel: "Link Text",
        urlPlaceholder: "Enter URL",
        linkTextPlaceholder: "Enter link text",
        cancelButton: "Cancel",
        addButton: "Add",
        updateButton: "Update",
      },
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "This story demonstrates the dynamic height feature. The editor starts at the minimum height (80px) and grows as you add content, up to the maximum height (300px). After reaching the maximum height, the content becomes scrollable. Try typing multiple paragraphs or lists to see the height adjustment in action.",
      },
    },
  },
};

/**
 * Story demonstrating video upload functionality
 */
export const VideoUploadDemo: Story = {
  args: {
    initialContent: `
      <h2>Video Upload Demo</h2>
      <p>This editor supports video file uploads with in-editor playback. Try these methods:</p>
      <ul>
        <li><strong>Attachment Button:</strong> Click the 📎 button and select a video file</li>
        <li><strong>Drag & Drop:</strong> Drag a video file from your computer into this editor</li>
        <li><strong>Paste:</strong> Copy a video file and paste it here (Ctrl+V)</li>
      </ul>
      <p>Supported video formats: MP4, WebM, OGG, AVI, MOV</p>
      
      <h3>Sample Video (for testing):</h3>
      <div style="margin: 8px 0; max-width: 100%;">
        <video controls style="max-width: 100%; height: auto; border-radius: 8px; box-shadow: 0 2px 8px rgba(0,0,0,0.1);">
          <source src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4" type="video/mp4">
          Your browser does not support the video tag.
          <a href="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4" target="_blank" style="color: #3b82f6; text-decoration: underline;">Download BigBuckBunny.mp4</a>
        </video>
        <div style="font-size: 12px; color: #64748b; margin-top: 4px; text-align: center;">BigBuckBunny.mp4</div>
      </div>
      
      <p>⬆️ This is how your uploaded videos will appear in the editor!</p>
    `,
    placeholder:
      "Try uploading a video file using the attachment button, drag & drop, or paste...",
    minHeight: "260px",
  },
  parameters: {
    docs: {
      description: {
        story: `
**Video Upload Functionality**

This story demonstrates the video upload and playback features:

- **Supported Formats**: MP4, WebM, OGG, AVI, MOV, QuickTime
- **Upload Methods**: Toolbar button, drag & drop, paste
- **Features**: Native HTML5 video player with controls, responsive sizing, fallback content
- **Styling**: Rounded corners, shadow, centered filename caption

The video player is fully functional with:
- Play/pause controls
- Volume control
- Fullscreen option
- Seek bar
- Download fallback for unsupported formats

Try uploading your own video files to see the functionality in action!
        `,
      },
    },
  },
};

// Toolbar customization stories - demonstrating how to hide specific options

export const BasicFormattingOnly: Story = {
  args: {
    placeholder: "This toolbar only shows basic text formatting options...",
    height: "h-52",
    showToolbar: true,
    editable: true,
    texts: {
      // Only include basic formatting - exclude lists, tables, mentions, etc.
      bold: "Bold",
      italic: "Italic",
      underline: "Underline",
      strikethrough: "Strikethrough",
      // Note: No lists, tables, mentions, colors, etc.
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "This story demonstrates how to show only basic text formatting options (bold, italic, underline, strikethrough) by including only these properties in the texts object. All other toolbar sections will be hidden.",
      },
    },
  },
};

export const NoAdvancedFeatures: Story = {
  args: {
    placeholder:
      "This editor excludes advanced features like tables, mentions, and attachments...",
    height: "h-52",
    showToolbar: true,
    editable: true,
    texts: {
      // Basic formatting
      bold: "Bold",
      italic: "Italic",
      underline: "Underline",
      strikethrough: "Strikethrough",
      // Links
      removeLink: "Remove Link",
      addLink: "Add Link",
      // Code
      codeBlock: "Code Block",
      inlineCode: "Inline Code",
      // Colors
      fontColor: "Font Color",
      colorPickerAriaLabel: "Color picker",
      // Lists
      bulletList: "Bullet List",
      orderedList: "Ordered List",
      // Link dialog texts
      linkDialog: {
        urlLabel: "URL",
        linkTextLabel: "Link Text (Optional)",
        urlPlaceholder: "https://example.com",
        linkTextPlaceholder: "Link display text",
        cancelButton: "Cancel",
        addButton: "Add Link",
        updateButton: "Update Link",
      },
      // Note: Excluded taskList, attach, image, mention, insertTable
    },
    colors: sampleColors,
  },
  parameters: {
    docs: {
      description: {
        story:
          "This story shows a toolbar without advanced features like task lists, tables, mentions, attachments, and image uploads. Perfect for simpler content editing scenarios.",
      },
    },
  },
};

export const ListsAndCodeOnly: Story = {
  args: {
    placeholder: "This editor is focused on lists and code formatting...",
    height: "h-52",
    showToolbar: true,
    editable: true,
    texts: {
      // Lists only
      bulletList: "Bullet List",
      orderedList: "Ordered List",
      taskList: "Task List",
      // Code only
      codeBlock: "Code Block",
      inlineCode: "Inline Code",
      // Note: No text formatting, tables, mentions, colors, etc.
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "This story demonstrates a specialized toolbar that only shows list and code formatting options. Useful for documentation or technical content where you want to limit formatting options.",
      },
    },
  },
};

export const CollaborationFocused: Story = {
  args: {
    placeholder:
      "This editor is optimized for collaborative writing with mentions and comments...",
    height: "h-52",
    showToolbar: true,
    editable: true,
    mentionSuggestions: sampleMentionSuggestions,
    texts: {
      // Basic formatting for readability
      bold: "Bold",
      italic: "Italic",
      // Collaboration features
      mention: "Mention",
      // Links for references
      removeLink: "Remove Link",
      addLink: "Add Link",
      linkDialog: {
        urlLabel: "URL",
        linkTextLabel: "Link Text (Optional)",
        urlPlaceholder: "https://example.com",
        linkTextPlaceholder: "Link display text",
        cancelButton: "Cancel",
        addButton: "Add Link",
        updateButton: "Update Link",
      },
      // Note: No code blocks, tables, colors - keeps it simple for collaboration
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "This story shows a toolbar optimized for collaborative writing. It includes mentions for team communication, basic formatting for readability, and links for references, while excluding technical features like code blocks and tables.",
      },
    },
  },
};

export const MinimalToolbar: Story = {
  args: {
    placeholder: "This editor has the most minimal toolbar possible...",
    height: "h-52",
    showToolbar: true,
    editable: true,
    texts: {
      // Only bold and italic - the absolute minimum
      bold: "Bold",
      italic: "Italic",
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "This story demonstrates the most minimal toolbar configuration with only bold and italic formatting. Perfect for scenarios where you want to provide basic emphasis while keeping the interface extremely simple.",
      },
    },
  },
};

export const NoFormattingToolbar: Story = {
  args: {
    placeholder:
      "This editor shows a toolbar with no formatting options (empty texts object)...",
    height: "h-52",
    showToolbar: true,
    editable: true,
    texts: {
      // Empty texts object - no toolbar buttons will be shown
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "This story demonstrates what happens when you provide an empty texts object. The toolbar will be visible but contain no formatting buttons, essentially creating a plain text editor with toolbar space reserved.",
      },
    },
  },
};

export const CustomToolbarConfiguration: Story = {
  args: {
    placeholder: "This editor shows a custom mix of formatting options...",
    height: "h-64",
    showToolbar: true,
    editable: true,
    colors: sampleColors,
    texts: {
      // Mix of different features for a custom workflow
      bold: "Bold",
      underline: "Underline", // Skip italic, include underline
      fontColor: "Font Color",
      colorPickerAriaLabel: "Color picker",
      bulletList: "Bullet List", // Only bullet lists, no ordered lists
      codeBlock: "Code Block", // Only code blocks, no inline code
      insertTable: "Insert Table",
      // Skip: italic, strikethrough, links, ordered lists, task lists, attachments, etc.
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "This story demonstrates a custom toolbar configuration mixing different feature categories. It includes bold (but not italic), underline (but not strikethrough), colors, bullet lists (but not ordered lists), code blocks (but not inline code), and tables. This shows how you can create highly specific toolbar configurations.",
      },
    },
  },
};

export const DocumentEditingMode: Story = {
  args: {
    initialContent: `
      <h1>Document Title</h1>
      <p>This is a sample document with various formatting options available.</p>
      <ul>
        <li>Bullet point one</li>
        <li>Bullet point two</li>
      </ul>
      <p>Try using the available formatting options in the toolbar above.</p>
    `,
    placeholder: "Start writing your document...",
    height: "h-80",
    showToolbar: true,
    editable: true,
    colors: sampleColors,
    texts: {
      // Document-focused features
      bold: "Bold",
      italic: "Italic",
      underline: "Underline",
      fontColor: "Font Color",
      colorPickerAriaLabel: "Color picker",
      bulletList: "Bullet List",
      orderedList: "Ordered List",
      removeLink: "Remove Link",
      addLink: "Add Link",
      insertTable: "Insert Table",
      linkDialog: {
        urlLabel: "URL",
        linkTextLabel: "Link Text (Optional)",
        urlPlaceholder: "https://example.com",
        linkTextPlaceholder: "Link display text",
        cancelButton: "Cancel",
        addButton: "Add Link",
        updateButton: "Update Link",
      },
      // Note: Excludes code blocks, mentions, attachments - focused on document editing
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "This story demonstrates a toolbar configuration optimized for document editing. It includes text formatting, colors, lists, links, and tables while excluding developer-focused features like code blocks and collaboration features like mentions.",
      },
    },
  },
};

export const DeveloperMode: Story = {
  args: {
    initialContent: `
      <h2>Technical Documentation</h2>
      <p>This editor is configured for technical writing and documentation.</p>
      <pre><code>function example() {
  console.log('Hello World');
}</code></pre>
      <ul>
        <li>Code blocks for examples</li>
        <li><code>Inline code</code> for references</li>
        <li>Tables for specifications</li>
      </ul>
    `,
    placeholder: "Write technical documentation...",
    height: "h-80",
    showToolbar: true,
    editable: true,
    texts: {
      // Developer/technical writing focused
      bold: "Bold",
      italic: "Italic",
      codeBlock: "Code Block",
      inlineCode: "Inline Code",
      bulletList: "Bullet List",
      orderedList: "Ordered List",
      insertTable: "Insert Table",
      removeLink: "Remove Link",
      addLink: "Add Link",
      linkDialog: {
        urlLabel: "URL",
        linkTextLabel: "Link Text (Optional)",
        urlPlaceholder: "https://example.com",
        linkTextPlaceholder: "Link display text",
        cancelButton: "Cancel",
        addButton: "Add Link",
        updateButton: "Update Link",
      },
      // Note: Excludes colors, decorative formatting, mentions - focused on technical content
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "This story shows a toolbar configuration optimized for developers and technical writers. It focuses on code formatting, lists, tables, and links while excluding decorative features like colors and collaboration features like mentions.",
      },
    },
  },
};
