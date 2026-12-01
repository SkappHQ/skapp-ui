import type { Meta, StoryObj } from "@storybook/react";
import ProgressBar from "./ProgressBar";

const meta: Meta<typeof ProgressBar> = {
  title: "Components/Atoms/ProgressBar",
  component: ProgressBar,
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component: `
# ProgressBar Component

A flexible progress bar component that supports both single and multi-segment modes with full accessibility features.

## Modes

- **Single**: Traditional progress bar for a single value
- **Multi**: Multi-segment progress bar with auto-calculated max from segments

## Features

✨ **Auto-calculated Max**: For multi-mode, max is automatically calculated from segment values  
🎨 **Flexible Gaps**: Control spacing between segments with Tailwind gap utilities  
♿ **Full Accessibility**: ARIA labels, roles, and screen reader support  
🎯 **TypeScript**: Strict typing with union types for different modes  
🆔 **Unique IDs**: Each segment requires a unique id (string or number) for proper React keys and data tracking  
🌍 **Internationalization**: Customizable screen reader texts with template variables for multi-language support  

## Internationalization

Customize screen reader announcements for different languages using two approaches:

### Simple String Override
For basic cases, use \`screenReaderText\` to completely override the default:

\`\`\`tsx
<ProgressBar
  mode="single"
  progress={75}
  max={100}
  screenReaderText="Progreso: 75 de 100 completados"
/>
\`\`\`

### Advanced Function-Based (Recommended)
For full control, use \`screenReaderTexts\` with callback functions that receive calculated values:

\`\`\`tsx
<ProgressBar
  mode="multi"
  segments={[...]}
  screenReaderTexts={{
    segmentProgress: (label, value, max) => 
      \`Progreso de \${label}: \${value} de \${max} completado\`,
    overallProgress: (totalValue, max, percentage) => 
      \`Progreso general: \${totalValue} de \${max} completado (\${percentage}% total)\`,
    singleProgress: (progress, max) => 
      \`Progreso: \${progress} de \${max}\`
  }}
/>
\`\`\`

### Function Parameters
- **segmentProgress**: \`(label, value, max) => string\`
- **overallProgress**: \`(totalValue, max, percentage) => string\`  
- **singleProgress**: \`(progress, max) => string\`

All values are calculated and passed to your functions!

## Usage

\`\`\`tsx
import { ProgressBar } from '@skapphq/skapp-ui';

// Single mode
<ProgressBar
  mode="single"
  progress={65}
  max={100}
  color="bg-blue-500"
/>

// Multi mode - Auto max (Biology: 25 + Chemistry: 30 = Max: 55)
<ProgressBar
  mode="multi"
  segments={[
    { id: "biology", value: 25, color: "bg-teal-500", label: "Biology" },
    { id: "chemistry", value: 30, color: "bg-emerald-500", label: "Chemistry" },
  ]}
  width="w-3/4"
  segmentGap="gap-2"
/>

// Multi mode - Override max
<ProgressBar
  mode="multi"
  segments={[
    { id: "biology", value: 25, color: "bg-teal-500", label: "Biology" },
    { id: "chemistry", value: 30, color: "bg-emerald-500", label: "Chemistry" },
  ]}
  max={100}  // Show as percentage out of 100
  segmentGap="gap-1"
/>
\`\`\`
        `,
      },
    },
  },
  argTypes: {
    mode: {
      control: { type: "radio" },
      options: ["single", "multi"],
      description: "Mode of the progress bar",
      table: { category: "Config" },
    },
    max: {
      control: { type: "number", min: 1, max: 1000 },
      description: "Maximum value",
      table: { category: "Config" },
    },
    height: {
      control: { type: "text" },
      description: "Height (Tailwind class)",
      table: { category: "Styling" },
    },
    width: {
      control: { type: "text" },
      description: "Width (Tailwind class)",
      table: { category: "Styling" },
    },
    segmentGap: {
      control: { type: "text" },
      description: "Gap between segments (gap-0.5, gap-1, gap-2, etc.)",
      table: { category: "Styling" },
    },
    screenReaderTexts: {
      control: { type: "object" },
      description: "Custom screen reader texts for internationalization",
      table: { category: "Accessibility" },
    },
    screenReaderText: {
      control: { type: "text" },
      description: "Simple custom screen reader text override (string)",
      table: { category: "Accessibility" },
    },
    className: {
      control: { type: "text" },
      description: "Additional CSS classes",
      table: { category: "Styling" },
    },
  },
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof ProgressBar>;

// Single mode stories
export const SingleBasic: Story = {
  name: "Single - Basic",
  args: {
    mode: "single",
    progress: 65,
    max: 100,
    color: "bg-blue-500",
    backgroundColor: "bg-gray-200",
    height: "h-3",
    width: "w-full",
  },
  parameters: {
    docs: {
      description: {
        story: `
### Basic Single Mode Progress Bar

The most common use case - a simple progress bar showing completion percentage.

**Key Features:**
- Clean, minimal design with default styling
- 65% completion (65 out of 100)
- Blue progress fill with gray background
- Standard height (h-3) for optimal visibility

**Usage:**
\`\`\`tsx
<ProgressBar
  mode="single"
  progress={65}
  max={100}
  color="bg-blue-500"
  backgroundColor="bg-gray-200"
  height="h-3"
/>
\`\`\`

**Perfect for:** Loading states, completion percentages, simple progress indicators
        `,
      },
    },
  },
};

export const SingleWithLabel: Story = {
  name: "Single - Success Style",
  args: {
    mode: "single",
    progress: 75,
    max: 100,
    color: "bg-green-500",
    backgroundColor: "bg-green-100",
    height: "h-4",
    width: "w-full",
  },
  parameters: {
    docs: {
      description: {
        story: `
### Success Style Progress Bar

A themed progress bar using green colors to indicate successful completion or positive progress.

**Key Features:**
- **Success Theme**: Green color palette (\`bg-green-500\` on \`bg-green-100\`)
- **Higher Progress**: 75% completion indicating good progress
- **Slightly Taller**: \`h-4\` for better visibility when showing success
- **Consistent Theme**: Background and fill colors from same color family

**Usage:**
\`\`\`tsx
<ProgressBar
  mode="single"
  progress={75}
  max={100}
  color="bg-green-500"
  backgroundColor="bg-green-100"
  height="h-4"
/>
\`\`\`

**Perfect for:** Success states, completed tasks, positive metrics, achievement progress
        `,
      },
    },
  },
};

export const SingleCustomColors: Story = {
  name: "Single - Custom Colors",
  args: {
    mode: "single",
    progress: 40,
    max: 100,
    color: "bg-purple-500",
    backgroundColor: "bg-purple-100",
    height: "h-2",
    width: "w-3/4",
  },
  parameters: {
    docs: {
      description: {
        story: `
### Custom Colors and Sizing

Demonstrates customization with purple theme and different dimensions.

**Key Features:**
- **Custom Purple Theme**: \`bg-purple-500\` fill with \`bg-purple-100\` background
- **Thin Height**: \`h-2\` for subtle progress indication
- **Partial Width**: \`w-3/4\` (75% of container width)
- **Mid-Range Progress**: 40% to show partial completion

**Usage:**
\`\`\`tsx
<ProgressBar
  mode="single"
  progress={40}
  max={100}
  color="bg-purple-500"
  backgroundColor="bg-purple-100"
  height="h-2"
  width="w-3/4"
/>
\`\`\`

**Perfect for:** Branded progress bars, compact layouts, subtle progress indicators
        `,
      },
    },
  },
};

export const SingleSquare: Story = {
  name: "Single - Square",
  args: {
    mode: "single",
    progress: 88,
    max: 100,
    color: "bg-red-500",
    backgroundColor: "bg-red-100",
    height: "h-6",
    width: "w-1/2",
  },
  parameters: {
    docs: {
      description: {
        story: `
### Bold and Prominent Progress Bar

A taller, more prominent progress bar with warning/alert styling.

**Key Features:**
- **Alert/Warning Theme**: Red color scheme for attention-grabbing display
- **Tall Height**: \`h-6\` for maximum visibility and impact
- **Compact Width**: \`w-1/2\` (50% width) for focused display
- **High Progress**: 88% completion showing near completion

**Usage:**
\`\`\`tsx
<ProgressBar
  mode="single"
  progress={88}
  max={100}
  color="bg-red-500"
  backgroundColor="bg-red-100"
  height="h-6"
  width="w-1/2"
/>
\`\`\`

**Perfect for:** Critical progress indicators, warnings, alerts, prominent status displays
        `,
      },
    },
  },
};

// Multi mode stories
export const MultiBasic: Story = {
  name: "Multi - Basic",
  args: {
    mode: "multi",
    segments: [
      { id: 1, value: 30, color: "bg-blue-500", label: "Frontend" },
      { id: 2, value: 25, color: "bg-pink-500", label: "Backend" },
      { id: 3, value: 15, color: "bg-orange-500", label: "Testing" },
    ],
    height: "h-4",
    width: "w-full",
    segmentGap: "gap-1",
  },
  parameters: {
    docs: {
      description: {
        story: `
### Basic Multi-Segment Progress Bar

Demonstrates the fundamental multi-segment functionality with auto-calculated maximum.

**Key Features:**
- **Auto-Calculated Max**: Total = 30 + 25 + 15 = 70 (no max prop needed)
- **Three Segments**: Frontend (30), Backend (25), Testing (15)
- **Color Variety**: Blue, pink, and orange segments for clear distinction
- **Gap Spacing**: \`gap-1\` creates visual separation between segments

**Usage:**
\`\`\`tsx
<ProgressBar
  mode="multi"
  segments={[
    { id: 1, value: 30, color: "bg-blue-500", label: "Frontend" },
    { id: 2, value: 25, color: "bg-pink-500", label: "Backend" },
    { id: 3, value: 15, color: "bg-orange-500", label: "Testing" }
  ]}
  height="h-4"
  segmentGap="gap-1"
/>
\`\`\`

**Perfect for:** Project breakdowns, task categorization, resource allocation display
        `,
      },
    },
  },
};

export const MultiAutoCalculated: Story = {
  name: "Multi - Auto Max (Biology + Chemistry)",
  args: {
    mode: "multi",
    segments: [
      { id: "biology", value: 25, color: "bg-teal-500", label: "Biology" },
      {
        id: "chemistry",
        value: 30,
        color: "bg-emerald-500",
        label: "Chemistry",
      },
    ],
    height: "h-4",
    width: "w-full",
    segmentGap: "gap-2",
  },
  parameters: {
    docs: {
      description: {
        story: `
### Auto-Calculated Maximum Example

Perfect example showing how the component automatically calculates the maximum from segment values.

**Key Features:**
- **Auto Max Calculation**: Biology (25) + Chemistry (30) = Max of 55
- **Larger Gaps**: \`gap-2\` creates more pronounced separation
- **Academic Theme**: Teal and emerald colors for educational context
- **Two Segments**: Simple yet effective visualization

**Usage:**
\`\`\`tsx
<ProgressBar
  mode="multi"
  segments={[
    { id: "biology", value: 25, color: "bg-teal-500", label: "Biology" },
    { id: "chemistry", value: 30, color: "bg-emerald-500", label: "Chemistry" }
  ]}
  segmentGap="gap-2"
/>
\`\`\`

**Perfect for:** Course progress, subject scores, comparative metrics, academic progress
        `,
      },
    },
  },
};

export const MultiWithLabels: Story = {
  name: "Multi - Task Status",
  args: {
    mode: "multi",
    max: 100,
    segments: [
      {
        id: "completed",
        value: 45,
        color: "bg-blue-500",
        label: "Completed",
        description: "Tasks that are fully completed",
      },
      {
        id: "progress",
        value: 20,
        color: "bg-orange-500",
        label: "In Progress",
        description: "Tasks currently being worked on",
      },
      {
        id: "review",
        value: 10,
        color: "bg-purple-500",
        label: "Review",
        description: "Tasks awaiting review",
      },
    ],
    height: "h-6",
    width: "w-3/4",
    segmentGap: "gap-1",
  },
  parameters: {
    docs: {
      description: {
        story:
          "Override max to 100 to show as percentage out of 100, even though total is only 75. Uses gap-1 spacing.",
      },
    },
  },
};

export const MultiResourceUsage: Story = {
  name: "Multi - Resource Usage",
  args: {
    mode: "multi",
    segments: [
      {
        id: "used",
        value: 8,
        color: "bg-red-500",
        label: "Used",
        description: "Currently allocated memory",
      },
      {
        id: "cache",
        value: 4,
        color: "bg-amber-500",
        label: "Cache",
        description: "Cached memory usage",
      },
      {
        id: "buffer",
        value: 2,
        color: "bg-blue-500",
        label: "Buffer",
        description: "Buffer memory usage",
      },
    ],
    height: "h-3",
    width: "w-1/2",
    segmentGap: "gap-0.5",
  },
  parameters: {
    docs: {
      description: {
        story:
          "Auto-calculated max: 8 + 4 + 2 = 14 GB total. Perfect for showing actual usage distribution. Uses gap-0.5 for tight spacing.",
      },
    },
  },
};

export const MultiBudgetBreakdown: Story = {
  name: "Multi - Budget Breakdown",
  args: {
    mode: "multi",
    segments: [
      {
        id: "development",
        value: 25000,
        color: "bg-green-500",
        label: "Development",
        description: "Software development costs",
      },
      {
        id: "design",
        value: 12000,
        color: "bg-blue-500",
        label: "Design",
        description: "UI/UX design expenses",
      },
      {
        id: "marketing",
        value: 8000,
        color: "bg-purple-500",
        label: "Marketing",
        description: "Marketing and promotion budget",
      },
      {
        id: "infrastructure",
        value: 3000,
        color: "bg-yellow-500",
        label: "Infrastructure",
        description: "Server and hosting costs",
      },
    ],
    height: "h-5",
    width: "w-full",
    segmentGap: "gap-1.5",
  },
  parameters: {
    docs: {
      description: {
        story:
          "Auto-calculated max: $48,000 total budget. Each segment shows its proportion of the total spend. Uses gap-1.5 for medium spacing.",
      },
    },
  },
};

/**
 * Demonstrates internationalization with Spanish screen reader texts
 */
export const InternationalizationSpanish: Story = {
  name: "Internationalization - Spanish",
  args: {
    mode: "multi",
    segments: [
      {
        id: "completado",
        value: 60,
        color: "bg-green-500",
        label: "Completado",
      },
      {
        id: "progreso",
        value: 30,
        color: "bg-orange-500",
        label: "En Progreso",
      },
      { id: "pendiente", value: 10, color: "bg-gray-400", label: "Pendiente" },
    ],
    height: "h-4",
    width: "w-full",
    segmentGap: "gap-1",
    screenReaderTexts: {
      segmentProgress: (label: string, value: number, max: number) =>
        `Progreso de ${label}: ${value} de ${max} completado`,
      overallProgress: (totalValue: number, max: number, percentage: number) =>
        `Progreso general: ${totalValue} de ${max} completado (${percentage}% total)`,
    },
  },
  parameters: {
    docs: {
      description: {
        story: `
### Internationalization Example

This story demonstrates how to customize screen reader texts for different languages. 
The \`screenReaderTexts\` prop allows you to override the default English functions:

\`\`\`tsx
<ProgressBar
  mode="multi"
  segments={[...]}
  screenReaderTexts={{
    segmentProgress: (label, value, max) => 
      \`Progreso de \${label}: \${value} de \${max} completado\`,
    overallProgress: (totalValue, max, percentage) => 
      \`Progreso general: \${totalValue} de \${max} completado (\${percentage}% total)\`
  }}
/>
\`\`\`

#### Function Parameters
- **segmentProgress**: \`(label: string, value: number, max: number) => string\`
- **overallProgress**: \`(totalValue: number, max: number, percentage: number) => string\`
- **singleProgress**: \`(progress: number, max: number) => string\`

All values are calculated and provided to your functions - no need for complex templating!
        `,
      },
    },
  },
};

/**
 * Demonstrates internationalization with French screen reader texts
 */
export const InternationalizationFrench: Story = {
  name: "Internationalization - French",
  args: {
    mode: "single",
    progress: 75,
    max: 100,
    color: "bg-blue-500",
    backgroundColor: "bg-blue-100",
    height: "h-4",
    width: "w-full",
    screenReaderTexts: {
      singleProgress: (progress: number, max: number) =>
        `Progrès: ${progress} sur ${max}`,
    },
  },
  parameters: {
    docs: {
      description: {
        story: `
### French Single Mode Example

Shows how to customize screen reader text for single mode progress bars in French.

\`\`\`tsx
<ProgressBar
  mode="single"
  progress={75}
  max={100}
  screenReaderTexts={{
    singleProgress: (progress, max) => \`Progrès: \${progress} sur \${max}\`
  }}
/>
\`\`\`
        `,
      },
    },
  },
};

/**
 * Demonstrates simple custom screen reader text override
 */
export const SimpleCustomText: Story = {
  name: "Simple Custom Screen Reader Text",
  args: {
    mode: "single",
    progress: 75,
    max: 100,
    color: "bg-blue-500",
    backgroundColor: "bg-blue-100",
    height: "h-4",
    width: "w-full",
    screenReaderText: "Progreso: 75 de 100 completados",
  },
  parameters: {
    docs: {
      description: {
        story: `
### Simple Custom Text Example

For basic internationalization, you can pass a simple string to override all screen reader text:

\`\`\`tsx
<ProgressBar
  mode="single"
  progress={75}
  max={100}
  screenReaderText="Progreso: 75 de 100 completados"
/>
\`\`\`

This overrides the default English text with your custom string.
        `,
      },
    },
  },
};

/**
 * Demonstrates simple custom screen reader text for multi mode
 */
export const SimpleCustomTextMulti: Story = {
  name: "Simple Custom Screen Reader Text - Multi",
  args: {
    mode: "multi",
    segments: [
      {
        id: "completed",
        value: 60,
        color: "bg-green-500",
        label: "Completado",
      },
      {
        id: "progress",
        value: 30,
        color: "bg-orange-500",
        label: "En Progreso",
      },
      { id: "pending", value: 10, color: "bg-gray-400", label: "Pendiente" },
    ],
    height: "h-4",
    width: "w-full",
    segmentGap: "gap-1",
    screenReaderText: "Progreso general: 100 tareas completadas en total",
  },
  parameters: {
    docs: {
      description: {
        story: `
### Simple Multi-Mode Custom Text

For multi-mode, the \`screenReaderText\` overrides the overall progress announcement:

\`\`\`tsx
<ProgressBar
  mode="multi"
  segments={[...]}
  screenReaderText="Progreso general: 100 tareas completadas en total"
/>
\`\`\`

The individual segment labels still use the function-based approach for more detailed control.
        `,
      },
    },
  },
};
