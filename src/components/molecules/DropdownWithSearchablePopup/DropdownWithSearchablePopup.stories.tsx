import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import DropdownWithSearchablePopup, {
  DropdownWithSearchablePopupProps,
  DropdownValue,
  DropdownOption,
} from "./DropdownWithSearchablePopup";
import { fn } from "storybook/test";
import { SearchIcon, AvatarIcon, PlusIcon } from "../../../icons";
import DropdownArrowIcon from "../../../icons/DropdownArrowIcon";
import Avatar from "../../atoms/Avatar/Avatar";
import AvatarChip from "../AvatarChip/AvatarChip";
import { storyAvatars } from "../../../assets/stories";

// Extended interfaces for stories with additional properties
interface RoleOption extends DropdownOption {
  department: string;
}

interface UserOption extends DropdownOption {
  email: string;
  avatar?: string;
}

interface CountryOption extends DropdownOption {
  code: string;
  flag: string;
}

interface AvatarChipOption extends DropdownOption {
  email: string;
  role: string;
}

interface EnvironmentOption extends DropdownOption {
  status: string;
  url?: string;
}

interface LongListUserOption extends DropdownOption {
  email: string;
  department: string;
  avatar: string;
}

interface MixedContentOption extends DropdownOption {
  category: string;
}

// Epic options data for the new enhanced stories
interface EpicOption extends DropdownOption {
  epicId: string;
  description: string;
  priority: "High" | "Medium" | "Low";
  status: "Active" | "Planned" | "Completed";
}

const epicOptions: EpicOption[] = [
  {
    label: "Optimize Mobile Performance",
    value: "optimize-mobile",
    id: "113",
    epicId: "SKP-113",
    description:
      "Improve app loading times and responsiveness on mobile devices",
    priority: "High",
    status: "Active",
  },
  {
    label: "Revamp Dashboard UI",
    value: "revamp-dashboard",
    id: "115",
    epicId: "SKP-115",
    description: "Modernize the main dashboard with new design system",
    priority: "Medium",
    status: "Active",
  },
  {
    label: "Enhance Data Privacy Features",
    value: "enhance-privacy",
    id: "114",
    epicId: "SKP-114",
    description: "Implement GDPR compliance and advanced privacy controls",
    priority: "High",
    status: "Planned",
  },
  {
    label: "Integrate Third-party APIs",
    value: "integrate-apis",
    id: "116",
    epicId: "SKP-116",
    description: "Connect with external services for enhanced functionality",
    priority: "Medium",
    status: "Planned",
  },
  {
    label: "Improve User Onboarding Experience",
    value: "improve-onboarding",
    id: "112",
    epicId: "SKP-112",
    description: "Streamline new user registration and first-time experience",
    priority: "Low",
    status: "Completed",
  },
  {
    label: "Implement Real-time Notifications",
    value: "realtime-notifications",
    id: "117",
    epicId: "SKP-117",
    description: "Add push notifications and real-time updates",
    priority: "Medium",
    status: "Active",
  },
  {
    label: "Upgrade Authentication System",
    value: "upgrade-auth",
    id: "118",
    epicId: "SKP-118",
    description: "Implement SSO and multi-factor authentication",
    priority: "High",
    status: "Planned",
  },
];

// Recent epic items (subset of epic options)
const recentEpicOptions: EpicOption[] = [
  epicOptions[0], // Optimize Mobile Performance
  epicOptions[1], // Revamp Dashboard UI
  epicOptions[5], // Implement Real-time Notifications
];

// Sample data for stories
const basicStringOptions = [
  "JavaScript",
  "TypeScript",
  "Python",
  "Java",
  "C++",
  "Go",
  "Rust",
  "Swift",
  "Kotlin",
  "Ruby",
];

const basicObjectOptions: RoleOption[] = [
  {
    label: "Frontend Developer",
    value: "frontend",
    id: "1",
    department: "Engineering",
  },
  {
    label: "Backend Developer",
    value: "backend",
    id: "2",
    department: "Engineering",
  },
  {
    label: "Full Stack Developer",
    value: "fullstack",
    id: "3",
    department: "Engineering",
  },
  {
    label: "UI/UX Designer",
    value: "designer",
    id: "4",
    department: "Design",
  },
  {
    label: "Product Manager",
    value: "pm",
    id: "5",
    department: "Product",
  },
  {
    label: "DevOps Engineer",
    value: "devops",
    id: "6",
    department: "Engineering",
  },
  {
    label: "Data Scientist",
    value: "data",
    id: "7",
    department: "Analytics",
  },
  {
    label: "Quality Assurance",
    value: "qa",
    id: "8",
    department: "Engineering",
  },
];

const avatarOptions: UserOption[] = [
  {
    label: "John Doe",
    value: "john",
    id: "1",
    email: "john@example.com",
    avatar: storyAvatars[4],
  },
  {
    label: "Jane Smith",
    value: "jane",
    id: "2",
    email: "jane@example.com",
    avatar: storyAvatars[5],
  },
  {
    label: "Bob Johnson",
    value: "bob",
    id: "3",
    email: "bob@example.com",
    avatar: storyAvatars[6],
  },
  {
    label: "Alice Brown",
    value: "alice",
    id: "4",
    email: "alice@example.com",
    avatar: storyAvatars[7],
  },
  {
    label: "Charlie Wilson",
    value: "charlie",
    id: "5",
    email: "charlie@example.com",
    avatar: storyAvatars[0],
  },
];

const countryOptions: CountryOption[] = [
  {
    label: "United States",
    value: "US",
    id: "1",
    code: "US",
    flag: "🇺🇸",
  },
  {
    label: "United Kingdom",
    value: "GB",
    id: "2",
    code: "GB",
    flag: "🇬🇧",
  },
  {
    label: "Canada",
    value: "CA",
    id: "3",
    code: "CA",
    flag: "🇨🇦",
  },
  {
    label: "Australia",
    value: "AU",
    id: "4",
    code: "AU",
    flag: "🇦🇺",
  },
  {
    label: "Germany",
    value: "DE",
    id: "5",
    code: "DE",
    flag: "🇩🇪",
  },
  {
    label: "France",
    value: "FR",
    id: "6",
    code: "FR",
    flag: "🇫🇷",
  },
  {
    label: "Japan",
    value: "JP",
    id: "7",
    code: "JP",
    flag: "🇯🇵",
  },
  {
    label: "South Korea",
    value: "KR",
    id: "8",
    code: "KR",
    flag: "🇰🇷",
  },
];

const avatarChipOptions: AvatarChipOption[] = [
  {
    label: "John Doe",
    value: "john",
    id: "1",
    email: "john@example.com",
    role: "Frontend Developer",
  },
  {
    label: "Jane Smith",
    value: "jane",
    id: "2",
    email: "jane@example.com",
    role: "Backend Developer",
  },
  {
    label: "Bob Johnson",
    value: "bob",
    id: "3",
    email: "bob@example.com",
    role: "Full Stack Developer",
  },
  {
    label: "Alice Brown",
    value: "alice",
    id: "4",
    email: "alice@example.com",
    role: "UI/UX Designer",
  },
  {
    label: "Charlie Wilson",
    value: "charlie",
    id: "5",
    email: "charlie@example.com",
    role: "Product Manager",
  },
];

const environmentOptions: EnvironmentOption[] = [
  {
    label: "Development",
    value: "dev",
    id: "1",
    status: "active",
    url: "https://dev.example.com",
  },
  {
    label: "Staging",
    value: "staging",
    id: "2",
    status: "active",
    url: "https://staging.example.com",
  },
  {
    label: "Production",
    value: "prod",
    id: "3",
    status: "active",
    url: "https://example.com",
  },
  {
    label: "Testing",
    value: "test",
    id: "4",
    status: "inactive",
  },
];

const longListOptions: LongListUserOption[] = Array.from(
  { length: 50 },
  (_, i) => ({
    label: `User ${i + 1}`,
    value: `user${i + 1}`,
    id: `${i + 1}`,
    email: `user${i + 1}@example.com`,
    department: ["Engineering", "Design", "Product", "Sales", "Marketing"][
      i % 5
    ],
    avatar: storyAvatars[i % storyAvatars.length],
  }),
);

const mixedContentOptions: MixedContentOption[] = [
  {
    label: "📄 Documents",
    value: "documents",
    id: "1",
    category: "Files",
  },
  {
    label: "🖼️ Images",
    value: "images",
    id: "2",
    category: "Files",
  },
  {
    label: "🎵 Audio",
    value: "audio",
    id: "3",
    category: "Media",
  },
  {
    label: "🎬 Video",
    value: "video",
    id: "4",
    category: "Media",
  },
  {
    label: "📊 Spreadsheets",
    value: "spreadsheets",
    id: "5",
    category: "Files",
  },
];

// Screen reader texts for accessibility
const defaultScreenReaderTexts = {
  dropdownButton: "Open dropdown menu",
  dropdownButtonCollapsed: "Dropdown collapsed",
  dropdownButtonExpanded: "Dropdown expanded",
  searchInput: "Search options",
  optionsAvailable: "options available",
  optionSelected: "selected",
  noOptions: "No options available",
  useArrowKeys: "Use arrow keys to navigate options",
  pressEnterToSelect: "Press Enter to select",
  pressEscapeToClose: "Press Escape to close",
};

const EnvironmentOptionRow: React.FC<{
  environment: EnvironmentOption;
  onSelect: () => void;
}> = ({ environment, onSelect }) => (
  <div
    className="flex cursor-pointer items-center justify-between bg-white px-3 py-2 transition-colors hover:bg-gray-50"
    onClick={onSelect}
  >
    <div className="text-sm font-medium">{environment.label}</div>
    <div className="text-xs text-gray-500">{environment.status}</div>
  </div>
);

const meta: Meta<typeof DropdownWithSearchablePopup> = {
  title: "Components/Molecules/DropdownWithSearchablePopup",
  component: DropdownWithSearchablePopup,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "A fully accessible dropdown component with search functionality, comprehensive keyboard navigation, and extensive customization options. Supports string, number, and object options with standardized label/value structure. Features ARIA compatibility, screen reader support, custom renderers for complex layouts, recent items section, and customizable action buttons. Perfect for epic selectors, user pickers, and other complex dropdown scenarios.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    // Data props
    options: {
      control: false,
      description: "Array of options to display in the dropdown",
    },
    value: {
      control: false,
      description: "Currently selected value",
    },
    onChange: {
      control: false,
      description: "Callback fired when the selected value changes",
    },

    // Display props
    placeholder: {
      control: { type: "text" },
      description: "Placeholder text shown when no option is selected",
    },
    searchPlaceholder: {
      control: { type: "text" },
      description: "Placeholder text for the search input",
    },
    noResultsText: {
      control: { type: "text" },
      description: "Text shown when no search results are found",
    },

    // Accessibility props
    label: {
      control: { type: "text" },
      description: "Label for the dropdown (visible)",
    },
    ariaLabel: {
      control: { type: "text" },
      description:
        "Accessible label for screen readers (when no visible label)",
    },
    ariaLabelledBy: {
      control: { type: "text" },
      description: "ID of element that labels this dropdown",
    },
    ariaDescribedBy: {
      control: { type: "text" },
      description: "ID of element that describes this dropdown",
    },
    ariaInvalid: {
      control: { type: "boolean" },
      description: "Whether the dropdown has a validation error",
    },
    ariaRequired: {
      control: { type: "boolean" },
      description: "Whether the dropdown is required",
    },
    ariaErrorMessage: {
      control: { type: "text" },
      description: "ID of element containing error message",
    },
    screenReaderTexts: {
      control: false,
      description:
        "Object containing all screen reader texts for full accessibility",
    },

    // Layout props
    width: {
      control: { type: "text" },
      description: "Width of the dropdown trigger (Tailwind CSS class)",
    },
    popupWidth: {
      control: { type: "text" },
      description: "Width of the dropdown popup (Tailwind CSS class)",
    },
    popupAlignment: {
      control: { type: "select" },
      options: ["left", "right", "center"],
      description: "Alignment of the popup relative to the trigger",
    },
    popupOffset: {
      control: { type: "object" },
      description:
        "Custom { x, y } pixel nudge applied on top of popupAlignment (x: +right / -left, y: +down / -up)",
    },
    maxHeight: {
      control: { type: "text" },
      description: "Maximum height of the dropdown popup (Tailwind CSS class)",
    },

    // Feature toggles
    searchable: {
      control: { type: "boolean" },
      description: "Whether to show the search input",
    },
    disabled: {
      control: { type: "boolean" },
      description: "Whether the dropdown is disabled",
    },

    // Footer action props
    showAction: {
      control: { type: "boolean" },
      description: "Whether to show the action button",
    },
    actionText: {
      control: { type: "text" },
      description: "Text for the action button",
    },
    actionIcon: {
      control: false,
      description: "Custom icon for the action button",
    },
    onAction: {
      control: false,
      description: "Callback fired when action is clicked",
    },
    actionFixed: {
      control: { type: "boolean" },
      description:
        "Whether action is fixed at bottom (true) or scrolls with content (false)",
    },

    // Recent items section
    showRecentItems: {
      control: { type: "boolean" },
      description: "Whether to show the recent items section",
    },
    recentItems: {
      control: false,
      description: "Array of recent items to display",
    },
    recentItemsLabel: {
      control: { type: "text" },
      description: "Label for the recent items section",
    },

    // Styling props
    triggerClassName: {
      control: { type: "text" },
      description: "Additional CSS classes for the trigger element",
    },
    dropdownClassName: {
      control: { type: "text" },
      description: "Additional CSS classes for the dropdown panel",
    },
    optionClassName: {
      control: { type: "text" },
      description: "Additional CSS classes for each option",
    },

    // Custom renderers
    renderTrigger: {
      control: false,
      description: "Custom trigger renderer function",
    },
    renderOption: {
      control: false,
      description:
        'Custom option renderer function. Return a single element. A plain element gets its id and tabIndex from the dropdown, so set role="option" and aria-selected on it and style keyboard focus with focus classes. A component is wrapped by the dropdown in an element that already has role="option", aria-selected, an id and a focus highlight, so the component must not set role="option" itself, and must render a single root element that is not focusable (no null, no Fragment), since Enter and Space are forwarded to it as a click.',
    },
    renderNoResults: {
      control: false,
      description: "Custom no results renderer function",
    },
  },
  args: {
    onChange: fn(),
    screenReaderTexts: defaultScreenReaderTexts,
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// Basic Examples
export const Default: Story = {
  args: {
    options: basicStringOptions,
    placeholder: "Select a programming language",
    searchPlaceholder: "Search languages...",
    noResultsText: "No languages found",
    label: "Programming Language",
    screenReaderTexts: defaultScreenReaderTexts,
  },
};

export const WithSelectedValue: Story = {
  args: {
    options: basicStringOptions,
    value: "TypeScript",
    placeholder: "Select a programming language",
    searchPlaceholder: "Search languages...",
    noResultsText: "No languages found",
    label: "Programming Language",
    screenReaderTexts: defaultScreenReaderTexts,
  },
};

export const ObjectOptions: Story = {
  args: {
    options: basicObjectOptions,
    placeholder: "Select a role",
    searchPlaceholder: "Search roles...",
    noResultsText: "No roles found",
    label: "Job Role",
    screenReaderTexts: defaultScreenReaderTexts,
  },
};

export const WithPreselectedObjectValue: Story = {
  args: {
    options: basicObjectOptions,
    value: basicObjectOptions[2], // Full Stack Developer
    placeholder: "Select a role",
    searchPlaceholder: "Search roles...",
    noResultsText: "No roles found",
    label: "Job Role",
    screenReaderTexts: defaultScreenReaderTexts,
  },
};

export const LongSelectedValueNarrowWidth: Story = {
  parameters: {
    docs: {
      description: {
        story:
          "A narrow `width` with a long preselected value: the default trigger fills the width and truncates the value with an ellipsis; hovering shows the full value.",
      },
    },
  },
  args: {
    options: [
      "Principal Full Stack Software Engineer, Platform Infrastructure",
      ...basicStringOptions,
    ],
    value: "Principal Full Stack Software Engineer, Platform Infrastructure",
    width: "w-48",
    placeholder: "Select a role",
    searchPlaceholder: "Search roles...",
    noResultsText: "No roles found",
    label: "Job Role",
    screenReaderTexts: defaultScreenReaderTexts,
  },
};

// Layout Examples
export const NonSearchable: Story = {
  args: {
    options: basicStringOptions,
    placeholder: "Select a programming language",
    label: "Programming Language",
    searchable: false,
    screenReaderTexts: defaultScreenReaderTexts,
  },
  parameters: {
    docs: {
      description: {
        story:
          "Dropdown without search functionality. Navigation is done purely with keyboard arrows.",
      },
    },
  },
};

export const Disabled: Story = {
  args: {
    options: basicStringOptions,
    placeholder: "Select a programming language",
    label: "Programming Language (Disabled)",
    disabled: true,
    screenReaderTexts: defaultScreenReaderTexts,
  },
  parameters: {
    docs: {
      description: {
        story: "Disabled dropdown with proper accessibility attributes.",
      },
    },
  },
};

export const DifferentSizes: Story = {
  args: {
    options: basicStringOptions,
    placeholder: "Custom width dropdown",
    label: "Custom Width",
    width: "w-96",
    popupWidth: "w-96",
    screenReaderTexts: defaultScreenReaderTexts,
  },
  parameters: {
    docs: {
      description: {
        story:
          "Dropdown with custom width settings for both trigger and popup.",
      },
    },
  },
};

export const PopupAlignment: Story = {
  render: () => (
    <div className="flex flex-col items-center gap-8">
      <div className="flex gap-8">
        <DropdownWithSearchablePopup
          options={basicStringOptions}
          placeholder="Left aligned"
          label="Left Aligned"
          popupAlignment="left"
          width="w-48"
          popupWidth="w-64"
          screenReaderTexts={defaultScreenReaderTexts}
        />
        <DropdownWithSearchablePopup
          options={basicStringOptions}
          placeholder="Center aligned"
          label="Center Aligned"
          popupAlignment="center"
          width="w-48"
          popupWidth="w-64"
          screenReaderTexts={defaultScreenReaderTexts}
        />
        <DropdownWithSearchablePopup
          options={basicStringOptions}
          placeholder="Right aligned"
          label="Right Aligned"
          popupAlignment="right"
          width="w-48"
          popupWidth="w-64"
          screenReaderTexts={defaultScreenReaderTexts}
        />
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: "Different popup alignment options: left, center, and right.",
      },
    },
  },
};

export const PopupOffset: Story = {
  render: () => (
    <div className="flex flex-col gap-8 p-4">
      <p className="max-w-2xl text-sm text-gray-600">
        <code>popupOffset</code> nudges the popup by a custom pixel amount on
        top of <code>popupAlignment</code> — <code>x</code> is horizontal
        (positive = right, negative = left) and <code>y</code> is vertical
        (positive = down). Open each dropdown to compare against the baseline.
        Works in both absolute and <code>useFixedPosition</code> modes.
      </p>
      <div className="flex flex-wrap gap-10">
        <DropdownWithSearchablePopup
          options={basicStringOptions}
          placeholder="No offset"
          label="Baseline (left, no offset)"
          popupAlignment="left"
          width="w-48"
          popupWidth="w-64"
          screenReaderTexts={defaultScreenReaderTexts}
        />
        <DropdownWithSearchablePopup
          options={basicStringOptions}
          placeholder="x: 40, y: 8"
          label="Left + offset { x: 40, y: 8 }"
          popupAlignment="left"
          popupOffset={{ x: 40, y: 8 }}
          width="w-48"
          popupWidth="w-64"
          screenReaderTexts={defaultScreenReaderTexts}
        />
        <DropdownWithSearchablePopup
          options={basicStringOptions}
          placeholder="x: -32"
          label="Right + offset { x: -32 }"
          popupAlignment="right"
          popupOffset={{ x: -32 }}
          width="w-48"
          popupWidth="w-64"
          screenReaderTexts={defaultScreenReaderTexts}
        />
        <DropdownWithSearchablePopup
          options={basicStringOptions}
          placeholder="y: 16"
          label="Center + offset { y: 16 }"
          popupAlignment="center"
          popupOffset={{ y: 16 }}
          width="w-48"
          popupWidth="w-64"
          screenReaderTexts={defaultScreenReaderTexts}
        />
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Custom pixel anchoring via popupOffset, applied on top of popupAlignment. Compares a baseline against horizontal, negative-horizontal (with right alignment), and vertical nudges. Tip: use the popupOffset control on other stories (e.g. Default) to tweak x/y interactively.",
      },
    },
  },
};

// Custom Renderers
export const CustomTriggerWithAvatar: Story = {
  render: (args) => {
    const [selectedValue, setSelectedValue] =
      React.useState<DropdownValue | null>(null);

    return (
      <DropdownWithSearchablePopup
        {...args}
        value={selectedValue}
        onChange={(value) => {
          setSelectedValue(value);
          args.onChange?.(value);
        }}
        renderTrigger={(value, isOpenState, disabled, triggerProps) => {
          const selectedUser = value as UserOption | null;
          return (
            <div
              className={`cursor-pointer`}
              ref={triggerProps.ref as React.RefObject<HTMLDivElement>}
              onClick={triggerProps.onClick}
              onKeyDown={triggerProps.onKeyDown}
              tabIndex={0}
              role="button"
              aria-expanded={triggerProps["aria-expanded"]}
              aria-haspopup={triggerProps["aria-haspopup"]}
              aria-controls={triggerProps["aria-controls"]}
              aria-describedby={triggerProps["aria-describedby"]}
              aria-labelledby={triggerProps["aria-labelledby"]}
              aria-label={
                triggerProps["aria-label"] ||
                (selectedUser?.label
                  ? `Selected: ${selectedUser.label}`
                  : "Select a team member")
              }
              aria-invalid={triggerProps["aria-invalid"]}
              aria-required={triggerProps["aria-required"]}
              aria-errormessage={triggerProps["aria-errormessage"]}
            >
              <AvatarChip
                avatarProps={{
                  id: `avatar-chip-${selectedUser?.id || "empty"}`,
                  src: selectedUser?.avatar,
                  alt: selectedUser ? `${selectedUser.label}` : "",
                  firstName: selectedUser
                    ? String(selectedUser.label).split(" ")[0]
                    : "",
                  lastName: selectedUser
                    ? String(selectedUser.label).split(" ")[1]
                    : "",
                }}
                label={String(selectedUser?.label || "Select a team member")}
                backgroundColor="bg-blue-50"
                textColor="text-blue-900"
              />
            </div>
          );
        }}
      />
    );
  },
  args: {
    options: avatarOptions,
    placeholder: "Select a team member",
    searchPlaceholder: "Search members...",
    noResultsText: "No members found",
    label: "Team Member",
    screenReaderTexts: {
      ...defaultScreenReaderTexts,
      dropdownButton: "Select team member",
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "Custom trigger renderer with avatar and user information display.",
      },
    },
  },
};

export const CustomOptionRenderer: Story = {
  args: {
    options: avatarOptions,
    placeholder: "Select a team member",
    searchPlaceholder: "Search members...",
    noResultsText: "No members found",
    label: "Team Member",
    renderOption: (option, index, onSelect) => {
      const user = option as UserOption;
      return (
        <div
          key={user.id}
          role="option"
          aria-selected={false}
          className="flex cursor-pointer items-center gap-3 px-3 py-3 transition-colors hover:bg-gray-50 focus:bg-gray-50 focus:outline-none"
          onClick={() => onSelect(option)}
          tabIndex={-1}
        >
          <Avatar
            id={`avatar-${user.id}`}
            src={user.avatar}
            alt={`${user.label}`}
            firstName={String(user.label).split(" ")[0]}
            lastName={String(user.label).split(" ")[1]}
            size="sm"
          />
          <div className="min-w-0 flex-1">
            <div className="truncate text-sm font-medium text-gray-900">
              {user.label}
            </div>
            <div className="truncate text-xs text-gray-500">{user.email}</div>
          </div>
        </div>
      );
    },
    screenReaderTexts: {
      ...defaultScreenReaderTexts,
      dropdownButton: "Select team member",
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "Custom option renderer with rich content including avatars and email addresses.",
      },
    },
  },
};

export const CustomNoResultsRenderer: Story = {
  args: {
    options: basicStringOptions,
    placeholder: "Search for languages",
    searchPlaceholder: "Type to search...",
    label: "Programming Language",
    renderNoResults: (searchTerm) => (
      <div className="flex flex-col items-center justify-center px-4 py-8 text-center">
        <div className="mb-2 text-4xl">🔍</div>
        <div className="mb-1 text-sm font-medium text-gray-900">
          No results for "{searchTerm}"
        </div>
        <div className="text-xs text-gray-500">
          Try searching with different keywords
        </div>
      </div>
    ),
    screenReaderTexts: defaultScreenReaderTexts,
  },
  parameters: {
    docs: {
      description: {
        story: "Custom no results renderer with enhanced visual feedback.",
      },
    },
  },
};

export const AvatarWithNameAndSelection: Story = {
  name: "Avatar + Name with Selected Value Display",
  render: (args) => {
    const [selectedValue, setSelectedValue] =
      React.useState<DropdownValue | null>(avatarOptions[1]);

    return (
      <DropdownWithSearchablePopup
        {...args}
        value={selectedValue}
        onChange={setSelectedValue}
      />
    );
  },
  args: {
    options: avatarOptions,
    placeholder: "Select a team member",
    searchPlaceholder: "Search members...",
    noResultsText: "No members found",
    label: "Team Member",
    renderOption: (option, index, onSelect) => {
      const user = option as UserOption;

      return (
        <div
          key={user.id}
          role="option"
          aria-selected={false}
          className="flex cursor-pointer items-center gap-3 px-3 py-3 transition-colors hover:bg-blue-50 focus:bg-blue-50 focus:outline-none"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            onSelect(option);
          }}
          onMouseDown={(e) => {
            e.preventDefault();
          }}
          tabIndex={-1}
        >
          <Avatar
            id={`option-avatar-${user.id}`}
            src={user.avatar}
            alt={`${user.label}`}
            firstName={String(user.label).split(" ")[0]}
            lastName={String(user.label).split(" ")[1]}
            size="sm"
          />
          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between">
              <div className="truncate text-sm font-medium text-gray-900">
                {user.label}
              </div>
            </div>
            <div className="truncate text-xs text-gray-500">{user.email}</div>
          </div>
        </div>
      );
    },
    screenReaderTexts: {
      ...defaultScreenReaderTexts,
      dropdownButton: "Select team member",
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "Complete example showing avatar + name in both trigger and options, with proper selected value display and visual feedback when an option is selected.",
      },
    },
  },
};

export const AvatarCompactView: Story = {
  name: "Compact Avatar + Name View",
  render: (args) => {
    const [selectedValue, setSelectedValue] =
      React.useState<DropdownValue | null>(avatarOptions[0]);

    return (
      <DropdownWithSearchablePopup
        {...args}
        value={selectedValue}
        onChange={setSelectedValue}
      />
    );
  },
  args: {
    options: avatarOptions,
    placeholder: "Select member",
    searchPlaceholder: "Search...",
    noResultsText: "No members found",
    label: "Team Member (Compact)",
    width: "w-64",
    popupWidth: "w-80",
    renderOption: (option, index, onSelect) => {
      const user = option as UserOption;

      return (
        <div
          key={user.id}
          role="option"
          aria-selected={false}
          className="flex cursor-pointer items-center gap-2 px-3 py-2.5 transition-colors hover:bg-gray-50 focus:bg-gray-50 focus:outline-none"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            onSelect(option);
          }}
          onMouseDown={(e) => {
            e.preventDefault();
          }}
          tabIndex={-1}
        >
          <Avatar
            id={`compact-option-${user.id}`}
            src={user.avatar}
            alt={`${user.label}`}
            firstName={String(user.label).split(" ")[0]}
            lastName={String(user.label).split(" ")[1]}
            size="sm"
          />
          <div className="min-w-0 flex-1">
            <div className="truncate text-sm font-medium text-gray-900">
              {user.label}
            </div>
          </div>
          <div className="text-xs text-gray-400">
            {user.email.split("@")[0]}
          </div>
        </div>
      );
    },
    screenReaderTexts: {
      ...defaultScreenReaderTexts,
      dropdownButton: "Select team member",
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "Compact view showing avatar + name in a smaller format, perfect for space-constrained layouts. Shows selected value with proper visual feedback.",
      },
    },
  },
};

// Complex Examples
export const CountrySelector: Story = {
  args: {
    options: countryOptions,
    placeholder: "Select a country",
    searchPlaceholder: "Search countries...",
    noResultsText: "No countries found",
    label: "Country",
    renderOption: (option, index, onSelect) => {
      const country = option as CountryOption;
      return (
        <div
          key={country.id}
          role="option"
          aria-selected={false}
          className="flex cursor-pointer items-center gap-3 px-3 py-2 transition-colors hover:bg-gray-50 focus:bg-gray-50 focus:outline-none"
          onClick={() => onSelect(option)}
          tabIndex={-1}
        >
          <span className="text-lg">{country.flag}</span>
          <div className="flex-1">
            <div className="text-sm font-medium">{country.label}</div>
            <div className="text-xs text-gray-500">{country.code}</div>
          </div>
        </div>
      );
    },
    screenReaderTexts: {
      ...defaultScreenReaderTexts,
      dropdownButton: "Select country",
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "Country selector with flags and country codes using custom option renderer.",
      },
    },
  },
};

export const EnvironmentSelector: Story = {
  args: {
    options: environmentOptions,
    placeholder: "Select environment",
    searchPlaceholder: "Search environments...",
    noResultsText: "No environments found",
    label: "Environment",
    renderOption: (option, index, onSelect) => {
      const env = option as EnvironmentOption;
      return (
        <div
          key={env.id}
          role="option"
          aria-selected={false}
          className="flex cursor-pointer items-center justify-between px-3 py-2 transition-colors hover:bg-gray-50 focus:bg-gray-50 focus:outline-none"
          onClick={() => onSelect(option)}
          tabIndex={-1}
        >
          <div className="flex items-center gap-2">
            <div
              className={`h-2 w-2 rounded-full ${
                env.status === "active" ? "bg-green-500" : "bg-gray-400"
              }`}
            />
            <div className="text-sm font-medium">{env.label}</div>
          </div>
          {env.url && (
            <div className="font-mono text-xs text-gray-500">{env.url}</div>
          )}
        </div>
      );
    },
    screenReaderTexts: {
      ...defaultScreenReaderTexts,
      dropdownButton: "Select environment",
    },
  },
  parameters: {
    docs: {
      description: {
        story: "Environment selector showing status indicators and URLs.",
      },
    },
  },
};

export const ComponentOption: Story = {
  args: {
    options: environmentOptions,
    placeholder: "Select environment",
    searchPlaceholder: "Search environments...",
    noResultsText: "No environments found",
    label: "Environment",
    renderOption: (option, index, onSelect) => {
      const environment = option as EnvironmentOption;
      return (
        <EnvironmentOptionRow
          key={environment.id}
          environment={environment}
          onSelect={() => onSelect(option)}
        />
      );
    },
    screenReaderTexts: {
      ...defaultScreenReaderTexts,
      dropdownButton: "Select environment",
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "renderOption returns a component with its own background that calls onSelect. The dropdown wraps it in an option element, so arrow keys, Home, End, Enter and Space work without the component handling focus.",
      },
    },
  },
};

export const LongList: Story = {
  args: {
    options: longListOptions,
    placeholder: "Select a user",
    searchPlaceholder: "Search users...",
    noResultsText: "No users found",
    label: "User (50 items)",
    maxHeight: "max-h-48",
    renderOption: (option, index, onSelect) => {
      const user = option as LongListUserOption;
      return (
        <div
          key={user.id}
          role="option"
          aria-selected={false}
          className="flex cursor-pointer items-center gap-3 px-3 py-2 transition-colors hover:bg-gray-50 focus:bg-gray-50 focus:outline-none"
          onClick={() => onSelect(option)}
          tabIndex={-1}
        >
          <Avatar
            id={`avatar-${user.id}`}
            src={user.avatar}
            alt={String(user.label)}
            firstName={String(user.label).split(" ")[0]}
            lastName={String(user.label).split(" ")[1]}
            size="sm"
          />
          <div className="min-w-0 flex-1">
            <div className="truncate text-sm font-medium">{user.label}</div>
            <div className="truncate text-xs text-gray-500">
              {user.department} • {user.email}
            </div>
          </div>
        </div>
      );
    },
    screenReaderTexts: defaultScreenReaderTexts,
  },
  parameters: {
    docs: {
      description: {
        story:
          "Performance test with 50 items showing scrollable behavior and search functionality.",
      },
    },
  },
};

export const MixedContent: Story = {
  args: {
    options: mixedContentOptions,
    placeholder: "Select file type",
    searchPlaceholder: "Search file types...",
    noResultsText: "No file types found",
    label: "File Type",
    renderOption: (option, index, onSelect) => {
      const item = option as MixedContentOption;
      return (
        <div
          key={item.id}
          role="option"
          aria-selected={false}
          className="group flex cursor-pointer items-center justify-between px-3 py-2 transition-colors hover:bg-gray-50 focus:bg-gray-50 focus:outline-none"
          onClick={() => onSelect(option)}
          tabIndex={-1}
        >
          <div className="text-sm font-medium">{item.label}</div>
          <div className="rounded-full bg-gray-100 px-2 py-1 text-xs text-gray-500 group-hover:bg-gray-200">
            {item.category}
          </div>
        </div>
      );
    },
    screenReaderTexts: defaultScreenReaderTexts,
  },
  parameters: {
    docs: {
      description: {
        story: "Mixed content with emojis and category tags.",
      },
    },
  },
};

// Accessibility Examples
export const WithAriaLabel: Story = {
  name: "Accessibility: ARIA Label",
  args: {
    options: basicStringOptions,
    placeholder: "Select a programming language",
    searchPlaceholder: "Search languages...",
    noResultsText: "No languages found",
    ariaLabel: "Choose your preferred programming language",
    screenReaderTexts: defaultScreenReaderTexts,
  },
  parameters: {
    docs: {
      description: {
        story:
          "Using ariaLabel for accessibility when no visible label is present.",
      },
    },
  },
};

export const RequiredField: Story = {
  name: "Accessibility: Required Field",
  args: {
    options: basicObjectOptions,
    placeholder: "Select a role",
    searchPlaceholder: "Search roles...",
    noResultsText: "No roles found",
    label: "Job Role",
    ariaRequired: true,
    screenReaderTexts: defaultScreenReaderTexts,
  },
  parameters: {
    docs: {
      description: {
        story:
          "Required field with proper ARIA attributes and visual indicators.",
      },
    },
  },
};

export const WithError: Story = {
  name: "Accessibility: Error State",
  args: {
    options: basicObjectOptions,
    placeholder: "Select a role",
    searchPlaceholder: "Search roles...",
    noResultsText: "No roles found",
    label: "Job Role",
    ariaRequired: true,
    ariaInvalid: true,
    ariaErrorMessage: "role-error",
    ariaDescribedBy: "role-error role-help",
    screenReaderTexts: defaultScreenReaderTexts,
  },
  render: (args) => (
    <div className="space-y-2">
      <DropdownWithSearchablePopup {...args} />
      <div id="role-help" className="text-sm text-gray-600">
        Please select your primary job role.
      </div>
      <div id="role-error" className="text-sm text-red-600" role="alert">
        Job role is required.
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: "Error state with proper ARIA error handling and descriptions.",
      },
    },
  },
};

export const CustomScreenReaderTexts: Story = {
  name: "Accessibility: Custom Screen Reader Texts",
  args: {
    options: countryOptions,
    placeholder: "Choose country",
    searchPlaceholder: "Search countries...",
    noResultsText: "No countries found",
    label: "Country",
    screenReaderTexts: {
      dropdownButton: "Open country selection menu",
      dropdownButtonCollapsed: "Country menu collapsed",
      dropdownButtonExpanded: "Country menu expanded",
      searchInput: "Filter countries by name",
      optionsAvailable: "countries available",
      optionSelected: "currently selected",
      noOptions: "No countries match your search",
      useArrowKeys: "Use up and down arrow keys to browse countries",
      pressEnterToSelect: "Press Enter key to select country",
      pressEscapeToClose: "Press Escape key to close menu",
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "Fully customized screen reader texts for better user experience. All texts can be localized.",
      },
    },
  },
};

// Styling Examples
export const CustomStyling: Story = {
  args: {
    options: basicStringOptions,
    placeholder: "Custom styled dropdown",
    searchPlaceholder: "Search...",
    noResultsText: "Nothing found",
    label: "Custom Styled",
    triggerClassName: "!bg-purple-50 !border-purple-200 hover:!bg-purple-100",
    dropdownClassName: "!bg-purple-50 !border-purple-200",
    optionClassName: "hover:!bg-purple-100",
    screenReaderTexts: defaultScreenReaderTexts,
  },
  parameters: {
    docs: {
      description: {
        story:
          "Custom styling using triggerClassName, dropdownClassName, and optionClassName props.",
      },
    },
  },
};

// Keyboard Navigation Guide
export const KeyboardNavigationGuide: Story = {
  name: "Keyboard Navigation Guide",
  args: {
    options: basicStringOptions,
    placeholder: "Try keyboard navigation!",
    searchPlaceholder: "Search languages...",
    noResultsText: "No languages found",
    label: "Programming Language",
    screenReaderTexts: defaultScreenReaderTexts,
  },
  parameters: {
    docs: {
      description: {
        story: `
## Keyboard Navigation

This dropdown is fully keyboard accessible:

### When Dropdown is Closed:
- **Enter** or **Space**: Open dropdown
- **Arrow Up/Down**: Open dropdown and move to first/last option

### When Dropdown is Open:
- **Arrow Up/Down**: Navigate between options
- **Home**: Jump to first option
- **End**: Jump to last option
- **Enter**: Select focused option
- **Escape**: Close dropdown and return focus to trigger
- **Tab**: Close dropdown and move focus to next element

### With Search Input:
- **Type**: Filter options
- **Arrow Up/Down**: Move focus from search to options
- **Enter**: Select first option if no option is focused

### Screen Reader Support:
- Announces dropdown state (collapsed/expanded)
- Announces number of available options
- Announces currently focused option
- Announces when option is selected
- Provides clear navigation instructions

### Testing Tips:
1. Tab to focus the dropdown trigger
2. Press Enter or Space to open
3. Use arrow keys to navigate options
4. Press Enter to select
5. Press Escape to close
        `,
      },
    },
  },
};

// Enhanced Features Stories
export const EpicSelectorWithRecentItems: Story = {
  args: {
    options: epicOptions,
    placeholder: "Select an epic...",
    searchPlaceholder: "Search epics...",
    noResultsText: "No epics found",
    label: "Epic Selector",
    showRecentItems: true,
    recentItems: recentEpicOptions,
    recentItemsLabel: "Recent",
    showAction: true,
    actionText: "Create epic",
    actionFixed: true,
    onAction: fn(),
    width: "w-96",
    popupWidth: "w-96",
    screenReaderTexts: {
      ...defaultScreenReaderTexts,
      dropdownButton: "Select an epic",
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "Epic selector with recent items section and fixed action button at the bottom.",
      },
    },
  },
};

export const EpicSelectorWithScrollableAction: Story = {
  args: {
    options: epicOptions,
    placeholder: "Choose an epic...",
    searchPlaceholder: "Search epics...",
    noResultsText: "No epics found",
    label: "Epic Selector (Scrollable Action)",
    showAction: true,
    actionText: "Create epic",
    actionFixed: false, // Scrolls with content
    onAction: fn(),
    width: "w-96",
    popupWidth: "w-96",
    maxHeight: "max-h-48", // Shorter to demonstrate scrolling
    screenReaderTexts: defaultScreenReaderTexts,
  },
  parameters: {
    docs: {
      description: {
        story:
          "Epic selector where the action button scrolls with the content instead of being fixed at the bottom.",
      },
    },
  },
};

export const WithRecentItemsOnly: Story = {
  args: {
    options: epicOptions,
    placeholder: "Select from recent epics...",
    searchPlaceholder: "Search epics...",
    noResultsText: "No epics found",
    label: "Recent Epic Selector",
    showRecentItems: true,
    recentItems: recentEpicOptions,
    recentItemsLabel: "Recent Epics",
    width: "w-96",
    popupWidth: "w-96",
    screenReaderTexts: defaultScreenReaderTexts,
  },
  parameters: {
    docs: {
      description: {
        story: "Dropdown showing recent items section without create action.",
      },
    },
  },
};

export const CustomCreateActionIcon: Story = {
  args: {
    options: epicOptions.slice(0, 3), // Fewer options for demo
    placeholder: "Select an epic...",
    searchPlaceholder: "Search epics...",
    noResultsText: "No epics found",
    label: "Custom Action Icon",
    showAction: true,
    actionText: "Add new epic",
    actionIcon: <PlusIcon />,
    actionFixed: true,
    onAction: fn(),
    width: "w-96",
    popupWidth: "w-96",
    screenReaderTexts: defaultScreenReaderTexts,
  },
  parameters: {
    docs: {
      description: {
        story: "Dropdown with custom create action icon and text.",
      },
    },
  },
};

export const AllEnhancedFeatures: Story = {
  args: {
    options: epicOptions,
    placeholder: "Select an epic...",
    searchPlaceholder: "Search epics...",
    noResultsText: "No epics found",
    label: "Full Featured Epic Selector",
    showRecentItems: true,
    recentItems: recentEpicOptions,
    recentItemsLabel: "Recently Used",
    showAction: true,
    actionText: "Create new epic",
    actionFixed: true,
    onAction: fn(),
    width: "w-96",
    popupWidth: "w-96",
    maxHeight: "max-h-80",
    screenReaderTexts: {
      ...defaultScreenReaderTexts,
      dropdownButton: "Open epic selector",
      searchInput: "Search for epics",
      optionsAvailable: "epics available",
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "Showcase of all enhanced features: recent items, fixed create action, search functionality, and proper epic formatting with SKP IDs.",
      },
    },
  },
};

export const EpicSelectorCompact: Story = {
  args: {
    options: epicOptions,
    placeholder: "Epic...",
    searchPlaceholder: "Search...",
    noResultsText: "No epics found",
    showRecentItems: true,
    recentItems: recentEpicOptions.slice(0, 2),
    recentItemsLabel: "Recent",
    showAction: true,
    actionText: "Create",
    actionFixed: true,
    onAction: fn(),
    width: "w-72",
    popupWidth: "w-72",
    maxHeight: "max-h-60",
    screenReaderTexts: defaultScreenReaderTexts,
  },
  parameters: {
    docs: {
      description: {
        story:
          "Compact version suitable for tighter layouts with shortened labels and smaller dimensions.",
      },
    },
  },
};
