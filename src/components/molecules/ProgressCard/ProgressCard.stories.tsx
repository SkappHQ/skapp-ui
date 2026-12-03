/**
 * Story: Multi mode with two legends, one with value 1 and one with value 0
 */
export const MultiLegendZero: StoryObj<typeof ProgressCard> = {
  name: "Multi - Legend with Zero Value",
  args: {
    title: "Task Completion",
    description:
      "Shows legend for all segments, but only non-zero in progress bar.",
    showLegend: true,
    useGridLayout: false,
    progressBarSettings: {
      mode: "multi",
      segments: [
        { id: "done", value: 1, color: "bg-green-500", label: "Done" },
        { id: "pending", value: 0, color: "bg-gray-400", label: "Pending" },
      ],
      height: "h-4",
      segmentGap: "gap-1",
    },
  },
  parameters: {
    docs: {
      description: {
        story: `
### Multi Mode: Legend with Zero Value

This story demonstrates that the legend will show all segments, including those with value 0, but the progress bar only displays segments with value > 0.

**Expected Behavior:**
- The legend displays both "Done" and "Pending".
- The progress bar only shows the "Done" segment (value 1), and does not render a bar for "Pending" (value 0).

**Usage:**
\`\`\`tsx
<ProgressCard
  title="Task Completion"
  description="Shows legend for all segments, but only non-zero in progress bar."
  showLegend={true}
  progressBarSettings={{
    mode: "multi",
    segments: [
      { id: "done", value: 1, color: "bg-green-500", label: "Done" },
      { id: "pending", value: 0, color: "bg-gray-400", label: "Pending" },
    ],
    height: "h-4",
    segmentGap: "gap-1",
  }}
/>
\`\`\`
        `,
      },
    },
  },
};
import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "storybook/test";
import ProgressCard from "./ProgressCard";
import { InsightsIcon } from "../../../icons";

const meta: Meta<typeof ProgressCard> = {
  title: "Components/Molecules/ProgressCard",
  component: ProgressCard,
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component: `
# ProgressCard Component

A card component that wraps the ProgressBar with title, description, and legend functionality.

## Features

✨ **Exact ProgressBar Types**: Uses the same interface as ProgressBar component  
🎨 **Auto Legend**: Shows bullet points with labels for multi-mode progress bars  
📱 **Flexible Layout**: Choose between flex or grid layout for legend items  
🎯 **Full Compatibility**: Supports both single and multi-segment progress bars  
🆔 **Unique Segment IDs**: Each segment requires a unique id (string or number) for proper identification  
🌍 **Internationalization**: Customizable screen reader texts for both ProgressBar and ProgressCard  
♿ **Card-Level Accessibility**: Custom screen reader summary with callback support

## Screen Reader Summary

The \`screenReaderSummary\` prop allows you to customize the accessibility announcement for the entire card:

### String Override
\`\`\`tsx
<ProgressCard
  screenReaderSummary="Custom summary text here"
  progressBarSettings={{...}}
/>
\`\`\`

### Callback Function (Recommended for Multi-Language)
\`\`\`tsx
<ProgressCard
  screenReaderSummary={(title, progress, max, mode) => 
    \`\${title}: \${progress} de \${max} completado en modo \${mode}\`
  }
  progressBarSettings={{...}}
/>
\`\`\`

#### Callback Parameters
- **title**: string - Card title or "Progress" if not provided  
- **progress**: number - Total progress value (sum for multi-mode)  
- **max**: number - Maximum value (calculated or provided)  
- **mode**: "single" | "multi" - Progress bar mode  

### Multi-Language Examples
\`\`\`tsx
// Spanish
screenReaderSummary: (title, progress, max, mode) => 
  \`Progreso: \${title}. \${progress} de \${max} completado\`

// French  
screenReaderSummary: (title, progress, max, mode) => 
  \`Progression: \${title}. \${progress} sur \${max} terminé\`

// German
screenReaderSummary: (title, progress, max, mode) => 
  \`Fortschritt: \${title}. \${progress} von \${max} abgeschlossen\`
\`\`\`  

## Modes

- **Single Mode**: Shows a single progress bar with title and description
- **Multi Mode**: Shows multi-segment progress bar with legend showing colored bullets and labels

## Internationalization

Customize ProgressBar screen reader announcements for different languages using simple functions:

\`\`\`tsx
// German example
<ProgressCard
  title="Projektfortschritt"
  progressBarSettings={{
    mode: "multi",
    segments: [...],
    screenReaderTexts: {
      segmentProgress: (label, value, max) => 
        \`\${label} Fortschritt: \${value} von \${max} abgeschlossen\`,
      overallProgress: (totalValue, max, percentage) => 
        \`Gesamtfortschritt: \${totalValue} von \${max} abgeschlossen (\${percentage}% gesamt)\`
    }
  }}
  cardScreenReaderTexts={{
    navigationInstructions: "Verwenden Sie die Pfeiltasten zum Navigieren",
    cardLabel: "Fortschrittskarte: {title}",
    legendGroupLabel: "Fortschrittslegende-Elemente"
  }}
/>
\`\`\`

### Function Parameters
- **ProgressBar**: \`(label, value, max)\`, \`(totalValue, max, percentage)\`, \`(progress, max)\`
- **ProgressCard**: \`{title}\`, \`{label}\`, \`{value}\` (template strings for card-specific text)

## Usage

\`\`\`tsx
import { ProgressCard } from '@skapp/skapp-ui';

// Single mode
<ProgressCard
  title="Project Progress"
  description="Overall completion status"
  progressBarSettings={{
    mode: "single",
    progress: 75,
    max: 100,
    color: "bg-blue-500"
  }}
/>

// Multi mode with legend
<ProgressCard
  title="Task Breakdown"
  description="Current sprint progress"
  showLegend={true}
  progressBarSettings={{
    mode: "multi",
    segments: [
      { id: 1, value: 45, color: "bg-green-500", label: "Completed" },
      { id: 2, value: 20, color: "bg-orange-500", label: "In Progress" },
      { id: 3, value: 10, color: "bg-purple-500", label: "Review" },
    ],
    segmentGap: "gap-1"
  }}
/>

// Multi mode with grid layout
<ProgressCard
  title="Budget Allocation"
  useGridLayout={true}
  progressBarSettings={{
    mode: "multi",
    segments: [
      { id: "dev", value: 25000, color: "bg-green-500", label: "Development" },
      { id: "design", value: 12000, color: "bg-blue-500", label: "Design" }
    ]
  }}
/>
\`\`\`
        `,
      },
    },
  },
  argTypes: {
    title: {
      control: { type: "text" },
      description: "Title displayed at the top of the card",
      table: { category: "Content" },
    },
    description: {
      control: { type: "text" },
      description: "Optional description below the title",
      table: { category: "Content" },
    },
    showLegend: {
      control: { type: "boolean" },
      description: "Show legend with bullet points (multi mode only)",
      table: { category: "Display" },
    },
    useGridLayout: {
      control: { type: "boolean" },
      description:
        "Use responsive grid layout (1 column on mobile, 2 columns on sm+) instead of flex for legend items",
      table: { category: "Layout" },
    },
    className: {
      control: { type: "text" },
      description: "Additional CSS classes for the card",
      table: { category: "Styling" },
    },
    progressBarSettings: {
      control: { type: "object" },
      description: "ProgressBar configuration object",
      table: { category: "Config" },
    },
    screenReaderSummary: {
      control: { type: "text" },
      description:
        "Custom screen reader summary for the card. Can be string or callback function (title, progress, max, mode) => string",
      table: { category: "Accessibility" },
    },
    onSegmentClick: {
      action: "segmentClicked",
      description:
        "Called with the segment when its legend row is clicked or activated by keyboard; makes legend rows buttons (multi mode only)",
      table: { category: "Events" },
    },
  },
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof ProgressCard>;

// Single mode stories
export const SingleBasic: Story = {
  name: "Single - Basic",
  args: {
    title: "Project Progress",
    description: "Overall completion status",
    progressBarSettings: {
      mode: "single",
      progress: 75,
      max: 100,
      color: "bg-blue-500",
      backgroundColor: "bg-gray-200",
      height: "h-4",
    },
  },
  parameters: {
    docs: {
      description: {
        story: `
### Basic Single Mode ProgressCard

The fundamental use case - a card wrapping a single progress bar with title and description.

**Key Features:**
- **Card Container**: Clean white card with padding and shadow
- **Title & Description**: Clear labeling for context
- **Single Progress Bar**: 75% completion with blue theme
- **Screen Reader Support**: Automatic accessibility with card-level focus

**Usage:**
\`\`\`tsx
<ProgressCard
  title="Project Progress"
  description="Overall completion status"
  progressBarSettings={{
    mode: "single",
    progress: 75,
    max: 100,
    color: "bg-blue-500"
  }}
/>
\`\`\`

**Perfect for:** Dashboard cards, project status, completion tracking, KPI displays
        `,
      },
    },
  },
};

export const SingleSuccess: Story = {
  name: "Single - Success",
  args: {
    title: "Deployment Status",
    description: "Production deployment completion",
    progressBarSettings: {
      mode: "single",
      progress: 88,
      max: 100,
      color: "bg-green-500",
      backgroundColor: "bg-green-100",
      height: "h-3",
    },
  },
};

export const SingleWarning: Story = {
  name: "Single - Warning",
  args: {
    title: "Storage Usage",
    description: "Current storage utilization",
    progressBarSettings: {
      mode: "single",
      progress: 85,
      max: 100,
      color: "bg-orange-500",
      backgroundColor: "bg-orange-100",
      height: "h-5",
    },
  },
};

export const SingleCustomBackground: Story = {
  name: "Single - Custom Background",
  args: {
    title: "Memory Performance",
    description: "System memory usage with custom styling",
    progressBarSettings: {
      mode: "single",
      progress: 65,
      max: 100,
      color: "bg-purple-600",
      backgroundColor: "bg-purple-100",
      height: "h-4",
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "Demonstrates the backgroundColor prop using Tailwind classes. You can use any Tailwind background color class like bg-purple-100, bg-gray-200, bg-blue-50, etc.",
      },
    },
  },
};

// Multi mode stories
export const MultiClickableLegend: Story = {
  name: "Multi - Clickable Legend",
  args: {
    title: "Release Progress",
    showLegend: true,
    progressBarSettings: {
      mode: "multi",
      segments: [
        { id: "todo", value: 3, color: "bg-blue-500", label: "To Do" },
        { id: "review", value: 0, color: "bg-purple-500", label: "In Review" },
        { id: "done", value: 2, color: "bg-green-500", label: "Done" },
      ],
    },
    onSegmentClick: fn(),
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);

    await userEvent.click(canvas.getByRole("button", { name: /To Do/i }));
    await expect(args.onSegmentClick).toHaveBeenCalledWith(
      expect.objectContaining({ id: "todo" }),
    );

    await userEvent.click(canvas.getByRole("button", { name: /In Review/i }));
    await expect(args.onSegmentClick).toHaveBeenCalledWith(
      expect.objectContaining({ id: "review" }),
    );
  },
};

export const MultiWithFlex: Story = {
  name: "Multi - Flex Legend",
  args: {
    title: "Sprint Progress",
    description: "Current sprint task breakdown",
    showLegend: true,
    useGridLayout: false,
    progressBarSettings: {
      mode: "multi",
      segments: [
        {
          id: 1,
          value: 45,
          color: "bg-green-500",
          label: "Completed",
          description: "Finished tasks",
        },
        {
          id: 2,
          value: 20,
          color: "bg-orange-500",
          label: "In Progress",
          description: "Currently working",
        },
        {
          id: 3,
          value: 10,
          color: "bg-purple-500",
          label: "Review",
          description: "Pending review",
        },
        {
          id: 4,
          value: 5,
          color: "bg-gray-400",
          label: "Blocked",
          description: "Blocked tasks",
        },
      ],
      height: "h-4",
      segmentGap: "gap-1",
    },
  },
  parameters: {
    docs: {
      description: {
        story: `
### Multi-Segment with Flex Legend

Complete sprint tracking card with multi-segment progress bar and vertical flex legend.

**Key Features:**
- **Multi-Segment Progress**: Four task categories with different colors
- **Flex Legend Layout**: Vertical stacking (\`useGridLayout: false\`)
- **Rich Descriptions**: Each segment has optional description for accessibility
- **Auto-Calculated Total**: 45 + 20 + 10 + 5 = 80 total tasks

**Usage:**
\`\`\`tsx
<ProgressCard
  title="Sprint Progress"
  description="Current sprint task breakdown"
  showLegend={true}
  useGridLayout={false}
  progressBarSettings={{
    mode: "multi",
    segments: [
      { id: 1, value: 45, color: "bg-green-500", label: "Completed" },
      { id: 2, value: 20, color: "bg-orange-500", label: "In Progress" },
      { id: 3, value: 10, color: "bg-purple-500", label: "Review" },
      { id: 4, value: 5, color: "bg-gray-400", label: "Blocked" }
    ]
  }}
/>
\`\`\`

**Perfect for:** Sprint boards, task management, workflow tracking, team progress
        `,
      },
    },
  },
};

export const MultiWithGrid: Story = {
  name: "Multi - Grid Legend",
  args: {
    title: "Resource Allocation",
    description: "Team resource distribution",
    showLegend: true,
    useGridLayout: true,
    progressBarSettings: {
      mode: "multi",
      segments: [
        {
          id: "frontend",
          value: 30,
          color: "bg-blue-500",
          label: "Frontend Development",
        },
        {
          id: "backend",
          value: 25,
          color: "bg-pink-500",
          label: "Backend Development",
        },
        {
          id: "qa",
          value: 15,
          color: "bg-teal-500",
          label: "Quality Assurance",
        },
        { id: "devops", value: 10, color: "bg-purple-500", label: "DevOps" },
      ],
      height: "h-5",
      segmentGap: "gap-1.5",
    },
  },
  parameters: {
    docs: {
      description: {
        story: `
### Multi-Segment with Grid Legend

Resource allocation card with responsive grid layout for compact legend display.

**Key Features:**
- **Responsive Grid Layout**: 1 column on mobile, 2 columns on sm+ (\`useGridLayout: true\`)
- **Resource Allocation**: Team distribution across development areas
- **Adaptive Display**: Grid layout saves vertical space on larger screens
- **Mobile Friendly**: Falls back to single column on small screens
- **Professional Labels**: Clear development role categorization

**Usage:**
\`\`\`tsx
<ProgressCard
  title="Resource Allocation"
  description="Team resource distribution"
  showLegend={true}
  useGridLayout={true}
  progressBarSettings={{
    mode: "multi",
    segments: [
      { id: "frontend", value: 30, color: "bg-blue-500", label: "Frontend Development" },
      { id: "backend", value: 25, color: "bg-pink-500", label: "Backend Development" },
      { id: "qa", value: 15, color: "bg-teal-500", label: "Quality Assurance" },
      { id: "devops", value: 10, color: "bg-purple-500", label: "DevOps" }
    ]
  }}
/>
\`\`\`

**Perfect for:** Team allocation, resource planning, budget distribution, capacity planning
        `,
      },
    },
  },
};

export const MultiNoLegend: Story = {
  name: "Multi - No Legend",
  args: {
    title: "Memory Usage",
    description: "Current system memory allocation",
    showLegend: false,
    useGridLayout: false,
    progressBarSettings: {
      mode: "multi",
      segments: [
        { id: "used", value: 8, color: "bg-red-500", label: "Used" },
        { id: "cache", value: 4, color: "bg-amber-500", label: "Cache" },
        { id: "buffer", value: 2, color: "bg-blue-500", label: "Buffer" },
      ],
      height: "h-3",
      segmentGap: "gap-0.5",
    },
  },
};

export const MultiBudget: Story = {
  name: "Multi - Budget Breakdown",
  args: {
    title: "Q4 Budget Allocation",
    description: "Quarterly budget distribution across departments",
    showLegend: true,
    useGridLayout: true,
    progressBarSettings: {
      mode: "multi",
      segments: [
        {
          id: "dev",
          value: 45000,
          color: "bg-green-500",
          label: "Development",
        },
        {
          id: "marketing",
          value: 25000,
          color: "bg-blue-500",
          label: "Marketing",
        },
        {
          id: "ops",
          value: 15000,
          color: "bg-purple-500",
          label: "Operations",
        },
        {
          id: "research",
          value: 10000,
          color: "bg-orange-500",
          label: "Research",
        },
      ],
      height: "h-6",
      segmentGap: "gap-2",
    },
  },
};

export const MultiAutoMax: Story = {
  name: "Multi - Auto Calculated Max",
  args: {
    title: "Course Completion",
    description: "Student progress across subjects",
    showLegend: true,
    useGridLayout: false,
    progressBarSettings: {
      mode: "multi",
      segments: [
        {
          id: "math",
          value: 85,
          color: "bg-emerald-500",
          label: "Mathematics",
        },
        { id: "science", value: 92, color: "bg-blue-500", label: "Science" },
        {
          id: "literature",
          value: 78,
          color: "bg-purple-500",
          label: "Literature",
        },
      ],
      height: "h-4",
      segmentGap: "gap-1",
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "Auto-calculated max from segments (85 + 92 + 78 = 255). Shows actual distribution without override.",
      },
    },
  },
};

export const MultiCustomStyling: Story = {
  name: "Multi - Custom Background Styling",
  args: {
    title: "Project Status Dashboard",
    description: "Task completion with custom background styling",
    showLegend: true,
    useGridLayout: true,
    progressBarSettings: {
      mode: "multi",
      segments: [
        {
          id: "design",
          value: 40,
          color: "bg-cyan-500",
          label: "Design Phase",
        },
        {
          id: "development",
          value: 35,
          color: "bg-indigo-500",
          label: "Development",
        },
        { id: "testing", value: 20, color: "bg-pink-500", label: "Testing" },
        { id: "review", value: 5, color: "bg-amber-500", label: "Review" },
      ],
      backgroundColor: "bg-slate-100",
      height: "h-5",
      segmentGap: "gap-1",
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "Shows multi-segment progress bar with custom backgroundColor prop set to 'bg-slate-100'. The backgroundColor accepts any Tailwind background class.",
      },
    },
  },
};

/**
 * Demonstrates internationalization with German text for ProgressBar only
 */
export const InternationalizationGerman: StoryObj<typeof ProgressCard> = {
  args: {
    title: "Projektfortschritt",
    description:
      "Aktueller Status der Projektaufgaben mit deutscher Übersetzung",
    showLegend: true,
    useGridLayout: false,
    progressBarSettings: {
      mode: "multi",
      segments: [
        {
          id: "abgeschlossen",
          value: 50,
          color: "var(--color-success-primary)",
          label: "Abgeschlossen",
        },
        {
          id: "in-bearbeitung",
          value: 30,
          color: "var(--color-warning-primary)",
          label: "In Bearbeitung",
        },
        {
          id: "ausstehend",
          value: 20,
          color: "var(--color-info-primary)",
          label: "Ausstehend",
        },
      ],
      screenReaderTexts: {
        segmentProgress: (label: string, value: number, max: number) =>
          `${label} Fortschritt: ${value} von ${max} abgeschlossen`,
        overallProgress: (
          totalValue: number,
          max: number,
          percentage: number,
        ) =>
          `Gesamtfortschritt: ${totalValue} von ${max} abgeschlossen (${percentage}% gesamt)`,
      },
    },
  },
  parameters: {
    docs: {
      description: {
        story: `
### German Internationalization Example

This story demonstrates internationalization support for the ProgressBar component within ProgressCard:

#### ProgressBar Internationalization
\`\`\`tsx
progressBarSettings={{
  // ... segments
  screenReaderTexts: {
    segmentProgress: (label, value, max) => 
      \`\${label} Fortschritt: \${value} von \${max} abgeschlossen\`,
    overallProgress: (totalValue, max, percentage) => 
      \`Gesamtfortschritt: \${totalValue} von \${max} abgeschlossen (\${percentage}% gesamt)\`
  }
}}
\`\`\`

#### Function Parameters
- **ProgressBar**: \`(label, value, max)\`, \`(totalValue, max, percentage)\`, \`(progress, max)\`
        `,
      },
    },
  },
};

/**
 * Shows mixing default and custom internationalization
 */
export const InternationalizationMixed: StoryObj<typeof ProgressCard> = {
  args: {
    title: "Progreso del Proyecto",
    description: "Estado actual con textos parcialmente personalizados",
    showLegend: true,
    useGridLayout: true,
    progressBarSettings: {
      mode: "multi",
      segments: [
        {
          id: "terminado",
          value: 70,
          color: "var(--color-success-primary)",
          label: "Terminado",
        },
        {
          id: "pendiente",
          value: 30,
          color: "var(--color-warning-primary)",
          label: "Pendiente",
        },
      ],
      // Only customize some screen reader texts, others use defaults
      screenReaderTexts: {
        segmentProgress: (label: string, value: number, max: number) =>
          `${label}: ${value} de ${max} completado`,
        // overallProgress will use default English function
      },
    },
  },
  parameters: {
    docs: {
      description: {
        story: `
### Partial Internationalization

This example shows how you can customize only specific ProgressBar texts while leaving others as defaults. 

\`\`\`tsx
// Only customize specific ProgressBar texts
screenReaderTexts={{
  segmentProgress: (label, value, max) => \`\${label}: \${value} de \${max} completado\`,
  // Other texts will use English defaults
}}
\`\`\`
        `,
      },
    },
  },
};

/**
 * Shows simple custom screen reader text for ProgressBar
 */
export const SimpleScreenReaderText: StoryObj<typeof ProgressCard> = {
  name: "Simple Screen Reader Text",
  args: {
    title: "Proyecto de Desarrollo",
    description: "Estado actual del proyecto con texto personalizado simple",
    showLegend: true,
    useGridLayout: false,
    progressBarSettings: {
      mode: "single",
      progress: 80,
      max: 100,
      color: "bg-blue-500",
      screenReaderText: "Progreso del proyecto: 80 de 100 completado",
    },
  },
  parameters: {
    docs: {
      description: {
        story: `
### Simple Screen Reader Text

For basic internationalization, use the simple \`screenReaderText\` prop on ProgressBar:

\`\`\`tsx
<ProgressCard
  title="Proyecto de Desarrollo"
  progressBarSettings={{
    mode: "single",
    progress: 80,
    max: 100,
    screenReaderText: "Progreso del proyecto: 80 de 100 completado"
  }}
/>
\`\`\`

This overrides the default English text with your custom string - simple and effective!
        `,
      },
    },
  },
};

/**
 * Shows simple string for screen reader summary
 */
export const StringScreenReaderSummary: StoryObj<typeof ProgressCard> = {
  name: "String Screen Reader Summary",
  args: {
    title: "Desarrollo Web",
    description: "Progreso del proyecto con resumen personalizado",
    showLegend: true,
    useGridLayout: false,
    progressBarSettings: {
      mode: "single",
      progress: 65,
      max: 100,
      color: "bg-green-500",
    },
    screenReaderSummary: "Proyecto Desarrollo Web: 65 por ciento completado",
  },
  parameters: {
    docs: {
      description: {
        story: `
### Simple String Summary

Use a simple string to override the default screen reader summary:

\`\`\`tsx
<ProgressCard
  title="Desarrollo Web"
  progressBarSettings={{
    mode: "single",
    progress: 65,
    max: 100
  }}
  screenReaderSummary="Proyecto Desarrollo Web: 65 por ciento completado"
/>
\`\`\`

This completely overrides the default summary with your custom text.
        `,
      },
    },
  },
};

/**
 * Demonstrates callback function for screen reader summary with Spanish
 */
export const SpanishCallbackSummary: StoryObj<typeof ProgressCard> = {
  name: "Spanish - Callback Summary",
  args: {
    title: "Progreso del Sprint",
    description: "Estado actual de las tareas del sprint",
    showLegend: true,
    useGridLayout: false,
    progressBarSettings: {
      mode: "multi",
      segments: [
        {
          id: "completado",
          value: 45,
          color: "bg-green-500",
          label: "Completado",
        },
        {
          id: "en-progreso",
          value: 30,
          color: "bg-orange-500",
          label: "En Progreso",
        },
        {
          id: "revision",
          value: 15,
          color: "bg-purple-500",
          label: "En Revisión",
        },
      ],
      segmentGap: "gap-1",
    },
    screenReaderSummary: (
      title: string,
      progress: number,
      max: number,
      mode: "single" | "multi",
    ) =>
      `Tarjeta de progreso: ${title}. Total: ${progress} de ${max} tareas completadas en modo ${mode === "multi" ? "múltiple" : "único"}`,
  },
  parameters: {
    docs: {
      description: {
        story: `
### Spanish Multi-Language Callback

This example shows how to use the callback function for Spanish language support:

\`\`\`tsx
<ProgressCard
  title="Progreso del Sprint"
  progressBarSettings={{
    mode: "multi",
    segments: [...]
  }}
  screenReaderSummary={(title, progress, max, mode) => 
    \`Tarjeta de progreso: \${title}. Total: \${progress} de \${max} tareas completadas en modo \${mode === "multi" ? "múltiple" : "único"}\`
  }
/>
\`\`\`

#### Callback Parameters Available:
- **title**: \`"Progreso del Sprint"\` - The card title
- **progress**: \`90\` - Total progress value (45+30+15)
- **max**: \`90\` - Maximum value (auto-calculated)
- **mode**: \`"multi"\` - Progress bar mode

This provides full control for internationalization!
        `,
      },
    },
  },
};

/**
 * Demonstrates French language support with callback
 */
export const FrenchCallbackSummary: StoryObj<typeof ProgressCard> = {
  name: "French - Callback Summary",
  args: {
    title: "Avancement du Projet",
    description: "État actuel du développement",
    showLegend: true,
    useGridLayout: true,
    progressBarSettings: {
      mode: "single",
      progress: 75,
      max: 100,
      color: "bg-blue-500",
    },
    screenReaderSummary: (
      title: string,
      progress: number,
      max: number,
      mode: "single" | "multi",
    ) =>
      `Carte de progression: ${title}. Avancement: ${progress} sur ${max} (${Math.round((progress / max) * 100)}% terminé)`,
  },
  parameters: {
    docs: {
      description: {
        story: `
### French Single Mode Callback

French language example with single mode progress bar:

\`\`\`tsx
<ProgressCard
  title="Avancement du Projet"
  progressBarSettings={{
    mode: "single",
    progress: 75,
    max: 100
  }}
  screenReaderSummary={(title, progress, max, mode) => 
    \`Carte de progression: \${title}. Avancement: \${progress} sur \${max} (\${Math.round((progress/max)*100)}% terminé)\`
  }
/>
\`\`\`

#### Calculated Values:
- **title**: \`"Avancement du Projet"\`
- **progress**: \`75\` 
- **max**: \`100\`
- **mode**: \`"single"\`
- **Percentage**: Calculated as \`Math.round((75/100)*100) = 75%\`
        `,
      },
    },
  },
};

/**
 * Shows German multi-segment with callback
 */
export const GermanMultiCallback: StoryObj<typeof ProgressCard> = {
  name: "German - Multi Callback",
  args: {
    title: "Projektfortschritt",
    description: "Aktuelle Entwicklungsphase",
    showLegend: true,
    useGridLayout: false,
    progressBarSettings: {
      mode: "multi",
      segments: [
        {
          id: "entwicklung",
          value: 40,
          color: "bg-green-500",
          label: "Entwicklung",
        },
        { id: "test", value: 25, color: "bg-orange-500", label: "Test" },
        {
          id: "dokumentation",
          value: 15,
          color: "bg-blue-500",
          label: "Dokumentation",
        },
      ],
      max: 100,
      segmentGap: "gap-1",
    },
    screenReaderSummary: (
      title: string,
      progress: number,
      max: number,
      mode: "single" | "multi",
    ) => {
      const percentage = Math.round((progress / max) * 100);
      if (mode === "multi") {
        return `Fortschrittskarte: ${title}. Gesamtfortschritt: ${progress} von ${max} Einheiten (${percentage}% abgeschlossen)`;
      } else {
        return `Fortschrittskarte: ${title}. Fortschritt: ${progress} von ${max} (${percentage}% fertig)`;
      }
    },
  },
  parameters: {
    docs: {
      description: {
        story: `
### German Multi-Segment with Complex Logic

Advanced callback with conditional logic for different modes:

\`\`\`tsx
<ProgressCard
  screenReaderSummary={(title, progress, max, mode) => {
    const percentage = Math.round((progress/max)*100);
    if (mode === "multi") {
      return \`Fortschrittskarte: \${title}. Gesamtfortschritt: \${progress} von \${max} Einheiten (\${percentage}% abgeschlossen)\`;
    } else {
      return \`Fortschrittskarte: \${title}. Fortschritt: \${progress} von \${max} (\${percentage}% fertig)\`;
    }
  }}
/>
\`\`\`

#### Features:
- **Conditional Logic**: Different text for single vs multi mode
- **Custom Calculations**: Manual percentage calculation
- **Rich Context**: Full German terminology
- **Values Used**: progress=80, max=100, mode="multi"
        `,
      },
    },
  },
};

/**
 * Shows simple string override for quick translations
 */
export const SimpleStringOverride: StoryObj<typeof ProgressCard> = {
  name: "Simple String Override",
  args: {
    title: "معاينة المشروع",
    description: "حالة التقدم الحالية",
    showLegend: true,
    useGridLayout: false,
    progressBarSettings: {
      mode: "single",
      progress: 60,
      max: 100,
      color: "bg-emerald-500",
    },
    screenReaderSummary:
      "كارت التقدم: معاينة المشروع. التقدم الحالي: ستون بالمائة مكتمل",
  },
  parameters: {
    docs: {
      description: {
        story: `
### Simple String Override (Arabic Example)

For simple translations, use a static string:

\`\`\`tsx
<ProgressCard
  title="معاينة المشروع"
  progressBarSettings={{
    mode: "single",
    progress: 60,
    max: 100
  }}
  screenReaderSummary="كارت التقدم: معاينة المشروع. التقدم الحالي: ستون بالمائة مكتمل"
/>
\`\`\`

**Benefits:**
- ✅ Quick and simple for static text
- ✅ No callback complexity needed
- ✅ Works with any language including RTL
- ❌ Doesn't update if progress values change

**Use When:** You have static text and don't need dynamic calculations.
        `,
      },
    },
  },
};

/**
 * Comprehensive multi-mode progress card with hidden legend for clean display
 */
export const MultiHiddenLegend: StoryObj<typeof ProgressCard> = {
  name: "Multi - Hidden Legend (Clean)",
  args: {
    title: "Time tracking",
    showLegend: false,
    useGridLayout: false,
    icon: <InsightsIcon onClick={() => alert("Insights Icon Clicked")} />,
    leftFooterContent: (
      <span className="body3 text-secondary-text">4h logged</span>
    ),

    progressBarSettings: {
      mode: "multi",
      segments: [
        {
          id: "planning",
          value: 100,
          color: "bg-primary-accent",
          label: "Planning Phase",
        },
        {
          id: "design",
          value: 85,
          color: "bg-semantic-red-accent",
          label: "Design Phase",
        },
      ],
      height: "h-5",
      segmentGap: "gap-1",
      max: 100,
    },
  },
};
