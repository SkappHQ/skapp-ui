import React, { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { DateRange } from "react-day-picker";
import BasicFilterStructure from "./BasicFilterStructure";
import SelectableItemList from "../SelectableItemList/SelectableItemList";
import DateRangePicker from "../DateRangePicker/DateRangePicker";

const meta: Meta<typeof BasicFilterStructure> = {
  title: "Components/Molecules/BasicFilterStructure",
  component: BasicFilterStructure,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "A structured filter container component with a header, content area, and action buttons. Provides a consistent layout for filter interfaces with reset and apply actions. Accepts any content as children, commonly used with SelectableItemList or other filter components.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    title: {
      control: { type: "text" },
      description: "Optional title displayed at the top of the filter",
    },
    children: {
      description: "Content to display in the filter body",
    },
    resetButtonProps: {
      control: { type: "object" },
      description: "Props for the reset button (tertiary variant)",
    },
    applyButtonProps: {
      control: { type: "object" },
      description: "Props for the apply button (primary variant)",
    },
  },
};

export default meta;
type Story = StoryObj<typeof BasicFilterStructure>;

const SelectableItemListWrapper = () => {
  const [selectedValues, setSelectedValues] = useState<string[]>(["frontend"]);

  const handleChipClick = (value: string) => {
    setSelectedValues((prev) =>
      prev.includes(value) ? prev.filter((v) => v !== value) : [...prev, value],
    );
  };

  return (
    <SelectableItemList
      title="Select Tags"
      items={[
        { label: "Frontend", value: "frontend" },
        { label: "Backend", value: "backend" },
        { label: "Design", value: "design" },
        { label: "Testing", value: "testing" },
      ]}
      selectedValues={selectedValues}
      onChipClick={handleChipClick}
    />
  );
};

const MultipleSelectableItemListsWrapper = () => {
  const [selectedStatuses, setSelectedStatuses] = useState<string[]>([
    "active",
  ]);
  const [selectedPriorities, setSelectedPriorities] = useState<string[]>([
    "high",
  ]);

  const handleStatusClick = (value: string) => {
    setSelectedStatuses((prev) =>
      prev.includes(value) ? prev.filter((v) => v !== value) : [...prev, value],
    );
  };

  const handlePriorityClick = (value: string) => {
    setSelectedPriorities((prev) =>
      prev.includes(value) ? prev.filter((v) => v !== value) : [...prev, value],
    );
  };

  return (
    <>
      <SelectableItemList
        title="Status"
        items={[
          { label: "Active", value: "active" },
          { label: "Pending", value: "pending" },
          { label: "Completed", value: "completed" },
          { label: "On Hold", value: "onhold" },
        ]}
        selectedValues={selectedStatuses}
        onChipClick={handleStatusClick}
      />
      <SelectableItemList
        title="Priority"
        items={[
          { label: "High", value: "high" },
          { label: "Medium", value: "medium" },
          { label: "Low", value: "low" },
        ]}
        selectedValues={selectedPriorities}
        onChipClick={handlePriorityClick}
      />
    </>
  );
};

const ManyContentWrapper = () => {
  const [selectedTechnologies, setSelectedTechnologies] = useState<string[]>([
    "react",
    "typescript",
  ]);
  const [selectedFrameworks, setSelectedFrameworks] = useState<string[]>([
    "nextjs",
  ]);
  const [selectedDatabases, setSelectedDatabases] = useState<string[]>([]);
  const [selectedTools, setSelectedTools] = useState<string[]>(["git"]);
  const [selectedLanguages, setSelectedLanguages] = useState<string[]>([
    "javascript",
  ]);

  const handleTechnologyClick = (value: string) => {
    setSelectedTechnologies((prev) =>
      prev.includes(value) ? prev.filter((v) => v !== value) : [...prev, value],
    );
  };

  const handleFrameworkClick = (value: string) => {
    setSelectedFrameworks((prev) =>
      prev.includes(value) ? prev.filter((v) => v !== value) : [...prev, value],
    );
  };

  const handleDatabaseClick = (value: string) => {
    setSelectedDatabases((prev) =>
      prev.includes(value) ? prev.filter((v) => v !== value) : [...prev, value],
    );
  };

  const handleToolClick = (value: string) => {
    setSelectedTools((prev) =>
      prev.includes(value) ? prev.filter((v) => v !== value) : [...prev, value],
    );
  };

  const handleLanguageClick = (value: string) => {
    setSelectedLanguages((prev) =>
      prev.includes(value) ? prev.filter((v) => v !== value) : [...prev, value],
    );
  };

  return (
    <>
      <SelectableItemList
        title="Technologies"
        items={[
          { label: "React", value: "react" },
          { label: "Vue", value: "vue" },
          { label: "Angular", value: "angular" },
          { label: "Svelte", value: "svelte" },
          { label: "TypeScript", value: "typescript" },
          { label: "GraphQL", value: "graphql" },
          { label: "REST API", value: "restapi" },
          { label: "WebSockets", value: "websockets" },
        ]}
        selectedValues={selectedTechnologies}
        onChipClick={handleTechnologyClick}
      />
      <SelectableItemList
        title="Frameworks"
        items={[
          { label: "Next.js", value: "nextjs" },
          { label: "Nuxt.js", value: "nuxtjs" },
          { label: "Express", value: "express" },
          { label: "NestJS", value: "nestjs" },
          { label: "Django", value: "django" },
          { label: "Flask", value: "flask" },
          { label: "Spring Boot", value: "springboot" },
          { label: "Laravel", value: "laravel" },
        ]}
        selectedValues={selectedFrameworks}
        onChipClick={handleFrameworkClick}
      />
      <SelectableItemList
        title="Databases"
        items={[
          { label: "PostgreSQL", value: "postgresql" },
          { label: "MySQL", value: "mysql" },
          { label: "MongoDB", value: "mongodb" },
          { label: "Redis", value: "redis" },
          { label: "Elasticsearch", value: "elasticsearch" },
          { label: "SQLite", value: "sqlite" },
          { label: "DynamoDB", value: "dynamodb" },
          { label: "Cassandra", value: "cassandra" },
        ]}
        selectedValues={selectedDatabases}
        onChipClick={handleDatabaseClick}
      />
      <SelectableItemList
        title="Development Tools"
        items={[
          { label: "Git", value: "git" },
          { label: "Docker", value: "docker" },
          { label: "Kubernetes", value: "kubernetes" },
          { label: "Jenkins", value: "jenkins" },
          { label: "GitHub Actions", value: "githubactions" },
          { label: "Webpack", value: "webpack" },
          { label: "Vite", value: "vite" },
          { label: "ESLint", value: "eslint" },
        ]}
        selectedValues={selectedTools}
        onChipClick={handleToolClick}
      />
      <SelectableItemList
        title="Programming Languages"
        items={[
          { label: "JavaScript", value: "javascript" },
          { label: "Python", value: "python" },
          { label: "Java", value: "java" },
          { label: "Go", value: "go" },
          { label: "Rust", value: "rust" },
          { label: "C#", value: "csharp" },
          { label: "Ruby", value: "ruby" },
          { label: "PHP", value: "php" },
        ]}
        selectedValues={selectedLanguages}
        onChipClick={handleLanguageClick}
      />
    </>
  );
};

const WithDateRangeWrapper = () => {
  const [selectedValues, setSelectedValues] = useState<string[]>(["frontend"]);
  const [dateRange, setDateRange] = useState<DateRange | undefined>();

  const handleChipClick = (value: string) => {
    setSelectedValues((prev) =>
      prev.includes(value) ? prev.filter((v) => v !== value) : [...prev, value],
    );
  };

  return (
    <>
      <DateRangePicker
        label="Date range"
        fromPlaceholder="From"
        toPlaceholder="To"
        value={dateRange}
        onChange={setDateRange}
      />
      <SelectableItemList
        title="Select Tags"
        items={[
          { label: "Frontend", value: "frontend" },
          { label: "Backend", value: "backend" },
          { label: "Design", value: "design" },
          { label: "Testing", value: "testing" },
        ]}
        selectedValues={selectedValues}
        onChipClick={handleChipClick}
      />
    </>
  );
};

export const WithDateRange: Story = {
  args: {
    title: "Filter Tasks",
    children: <WithDateRangeWrapper />,
    resetButtonProps: {
      children: "Reset",
      onClick: () => console.log("Reset clicked"),
    },
    applyButtonProps: {
      children: "Apply",
      onClick: () => console.log("Apply clicked"),
    },
  },
};

export const SingleSection: Story = {
  args: {
    title: "Filter Projects",
    children: <SelectableItemListWrapper />,
    resetButtonProps: {
      children: "Reset",
      onClick: () => console.log("Reset clicked"),
    },
    applyButtonProps: {
      children: "Apply",
      onClick: () => console.log("Apply clicked"),
    },
  },
};

export const MultipleSections: Story = {
  args: {
    title: "Advanced Filters",
    children: <MultipleSelectableItemListsWrapper />,
    resetButtonProps: {
      children: "Clear All",
      onClick: () => console.log("Clear all clicked"),
    },
    applyButtonProps: {
      children: "Apply Filters",
      onClick: () => console.log("Apply filters clicked"),
    },
  },
};

export const ScrollableContent: Story = {
  args: {
    title: "Filter by Skills",
    children: <ManyContentWrapper />,
    resetButtonProps: {
      children: "Reset All",
      onClick: () => console.log("Reset all clicked"),
    },
    applyButtonProps: {
      children: "Apply",
      onClick: () => console.log("Apply clicked"),
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "Demonstrates scrollable content area with many filter sections. The content area scrolls independently while the title and action buttons remain fixed.",
      },
    },
  },
};
