import React, { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "storybook/test";
import {
  closestCenter,
  DndContext,
  DragEndEvent,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import QuestionCard, {
  QuestionCardOption,
  QuestionCardProps,
} from "./QuestionCard";

const typeOptions: QuestionCardProps["typeOptions"] = [
  {
    id: "multiple-choice",
    label: "Multiple choice",
    value: "multiple-choice",
    answerFormat: "options",
  },
  {
    id: "text-answer",
    label: "Text answer",
    value: "text-answer",
    answerFormat: "text",
  },
];

const reviewTypes: QuestionCardProps["reviewTypes"] = [
  { id: "self", label: "Self" },
  { id: "supervisor", label: "Supervisor" },
  { id: "peer", label: "Peer" },
];

const initialOptions: QuestionCardOption[] = [
  { id: "1", text: "Below expectations" },
  { id: "2", text: "Partly meets" },
  { id: "3", text: "Meets" },
  { id: "4", text: "Exceeds" },
];

const texts: QuestionCardProps["texts"] = {
  questionPlaceholder: "Enter the question",
  optionPlaceholder: "Enter an option",
  addOption: "Add option",
  answerLabel: "Reviewer answer",
  answerPlaceholder: "Reviewers type their answers here",
  reviewTypes: {
    label: "Review type",
    placeholder: "Select review type",
    noOptions: "No review types available",
    all: "All",
  },
  required: "Required",
};

const ariaLabels: QuestionCardProps["ariaLabels"] = {
  dragHandle: "Drag to reorder the question",
  delete: "Delete question",
  question: "Question",
  type: "Answer type",
  option: "Option {number}",
  removeOption: "Remove option {number}",
  required: "Required",
};

/** The card holds no state, so each story keeps the values here the way a parent would */
const ControlledQuestionCard = (args: QuestionCardProps) => {
  const [type, setType] = useState(args.type);
  const [question, setQuestion] = useState(args.question);
  const [options, setOptions] = useState(args.options);
  const [isRequired, setIsRequired] = useState(args.isRequired);
  const [selectedReviewTypes, setSelectedReviewTypes] = useState(
    args.selectedReviewTypes,
  );

  return (
    <QuestionCard
      {...args}
      type={type}
      onTypeChange={setType}
      question={question}
      onQuestionChange={setQuestion}
      options={options}
      onOptionChange={(id, text) =>
        setOptions((previous) =>
          previous.map((option) =>
            option.id === id ? { ...option, text } : option,
          ),
        )
      }
      onOptionRemove={(id) =>
        setOptions((previous) => previous.filter((option) => option.id !== id))
      }
      onAddOption={(text) =>
        setOptions((previous) => [
          ...previous,
          {
            id: String(
              Math.max(0, ...previous.map(({ id }) => Number(id))) + 1,
            ),
            text,
          },
        ])
      }
      isRequired={isRequired}
      onRequiredChange={setIsRequired}
      selectedReviewTypes={selectedReviewTypes}
      onReviewTypesChange={setSelectedReviewTypes}
    />
  );
};

const meta: Meta<QuestionCardProps> = {
  title: "Components/Organisms/QuestionCard",
  component: QuestionCard,
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "A card for one question of a form, editable or read only. It holds no state: the parent owns the values, the option list and the validation. Inside a dnd-kit `DndContext` and `SortableContext` its handle reorders it with the pointer or the keyboard. The stories keep the type, question, options, required and review type values in their own state, so changing those controls in the panel has no effect after the story has loaded.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    id: {
      control: { type: "text" },
      description:
        "Unique id of the question, used to order the card inside its `SortableContext`",
    },
    type: {
      control: { type: "select" },
      options: ["multiple-choice", "text-answer"],
      description: "Selected value of the answer type dropdown",
    },
    typeOptions: {
      control: { type: "object" },
      description:
        "Options of the answer type dropdown; each has the `answerFormat` of its type, 'options' or 'text'",
    },
    question: {
      control: { type: "text" },
      description: "Question text",
    },
    options: {
      control: { type: "object" },
      description:
        "Answer options, shown when the selected type's `answerFormat` is 'options'",
    },
    minOptions: {
      control: { type: "number" },
      description:
        "Fewest options the question can have; the remove buttons are disabled at this count",
    },
    maxOptions: {
      control: { type: "number" },
      description:
        "Most options the question can have; the 'Add option' row is hidden once it is reached",
    },
    isRequired: {
      control: { type: "boolean" },
      description: "Whether the question must be answered",
    },
    reviewTypes: {
      control: { type: "object" },
      description: "Reviewer types offered in the footer dropdown",
    },
    selectedReviewTypes: {
      control: { type: "object" },
      description: "Ids of the selected reviewer types",
    },
    isReadOnly: {
      control: { type: "boolean" },
      description: "Shows the question as a summary instead of editable fields",
    },
    isDraggable: {
      control: { type: "boolean" },
      description: "Whether the drag handle is shown",
    },
    maxLengths: {
      control: { type: "object" },
      description: "Most characters the question and each option accept",
    },
    errors: {
      control: { type: "object" },
      description:
        "Validation messages the parent supplies: question and options by id",
    },
    texts: {
      control: { type: "object" },
      description: "All user-facing text",
    },
    ariaLabels: {
      control: { type: "object" },
      description:
        "All ARIA labels; `option` and `removeOption` take a {number} placeholder",
    },
    className: {
      control: { type: "text" },
      description: "Additional class names for the root element",
    },
  },
  args: {
    id: "question-1",
    type: "multiple-choice",
    typeOptions,
    question: "What is one thing this person could improve?",
    options: initialOptions,
    isRequired: false,
    reviewTypes,
    selectedReviewTypes: ["self", "supervisor"],
    texts,
    ariaLabels,
    onDelete: fn(),
  },
  render: (args) => <ControlledQuestionCard {...args} />,
};

export default meta;
type Story = StoryObj<QuestionCardProps>;

export const Default: Story = {
  parameters: {
    docs: {
      description: {
        story:
          "Editable multiple choice question. Removing an option moves focus to the next remove button, and typing in the empty 'Add option' row adds an option while the cursor stays in it. The footer dropdown picks the reviewer types.",
      },
    },
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByLabelText("Remove option 2"));
    await expect(canvas.getByLabelText("Remove option 2")).toHaveFocus();
    const addOption = canvas.getByPlaceholderText("Add option");
    await userEvent.type(addOption, "Ok");
    await expect(await canvas.findByLabelText("Option 4")).toHaveValue("Ok");
    await expect(canvas.getByPlaceholderText("Add option")).toHaveValue("");
    await expect(
      canvas.getByRole("combobox", { name: "Review type" }),
    ).toHaveTextContent("Self, Supervisor");
  },
};

export const TextAnswer: Story = {
  args: { type: "text-answer" },
};

export const WithoutReviewTypes: Story = {
  args: {
    reviewTypes: undefined,
    selectedReviewTypes: undefined,
    texts: { ...texts, reviewTypes: undefined },
  },
  parameters: {
    docs: {
      description: {
        story:
          "With no `reviewTypes`, the footer has only the Required toggle.",
      },
    },
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.queryByRole("combobox")).toBeNull();
    await expect(canvas.getByText("Required")).toBeVisible();
  },
};

export const MinOptionsReached: Story = {
  args: { minOptions: 2, options: initialOptions.slice(0, 3) },
  parameters: {
    docs: {
      description: {
        story:
          "At `minOptions` the remove buttons are disabled and focus moves to the next one; they work again when an option is added.",
      },
    },
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByLabelText("Remove option 3"));
    await expect(canvas.getByLabelText("Remove option 1")).toHaveAttribute(
      "aria-disabled",
      "true",
    );
    await expect(canvas.getByLabelText("Remove option 2")).toHaveFocus();
    await userEvent.type(canvas.getByPlaceholderText("Add option"), "A");
    await expect(canvas.getByLabelText("Remove option 1")).toHaveAttribute(
      "aria-disabled",
      "false",
    );
  },
};

export const MaxOptionsReached: Story = {
  args: {
    maxOptions: 6,
    options: [
      ...initialOptions,
      { id: "5", text: "Far exceeds" },
      { id: "6", text: "Outstanding" },
    ],
  },
  parameters: {
    docs: {
      description: {
        story:
          "At `maxOptions` the 'Add option' row is gone, and it returns when an option is removed.",
      },
    },
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.queryByPlaceholderText("Add option")).toBeNull();
    await userEvent.click(canvas.getByLabelText("Remove option 1"));
    await expect(canvas.getByPlaceholderText("Add option")).toBeVisible();
  },
};

export const ErrorState: Story = {
  args: {
    question: "",
    options: [
      { id: "1", text: "Meets" },
      { id: "2", text: "" },
    ],
    errors: {
      question: "Enter a question",
      options: { "2": "Enter an option" },
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "The parent supplies the messages; empty fields show their placeholders.",
      },
    },
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText("Enter a question")).toBeVisible();
    await expect(canvas.getByText("Enter an option")).toBeVisible();
  },
};

export const ReadOnly: Story = {
  args: { isReadOnly: true, isRequired: true },
  render: (args) => <QuestionCard {...args} />,
  parameters: {
    docs: {
      description: {
        story:
          "A summary of the question. It needs no editing handlers; the required star is announced by `ariaLabels.required`.",
      },
    },
  },
};

export const ReadOnlyTextAnswer: Story = {
  args: {
    isReadOnly: true,
    type: "text-answer",
    isRequired: true,
  },
  render: (args) => <QuestionCard {...args} />,
};

export const NotDraggable: Story = {
  args: { isDraggable: false },
  parameters: {
    docs: {
      description: {
        story:
          "Used on its own, outside a `SortableContext`, the card hides its drag handle.",
      },
    },
  },
};

const initialQuestions = [
  {
    id: "question-1",
    question: "What is one thing this person could improve?",
  },
  { id: "question-2", question: "What is one thing this person does well?" },
  { id: "question-3", question: "How does this person handle feedback?" },
];

const SortableQuestions = (args: QuestionCardProps) => {
  const [questions, setQuestions] = useState(initialQuestions);
  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
  );

  const handleDragEnd = ({ active, over }: DragEndEvent) => {
    if (!over || active.id === over.id) return;
    const from = questions.findIndex(({ id }) => id === active.id);
    const to = questions.findIndex(({ id }) => id === over.id);
    setQuestions(arrayMove(questions, from, to));
  };

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragEnd={handleDragEnd}
    >
      <SortableContext
        items={questions.map(({ id }) => id)}
        strategy={verticalListSortingStrategy}
      >
        <div className="flex flex-col gap-4">
          {questions.map(({ id, question }) => (
            <ControlledQuestionCard
              key={id}
              {...args}
              id={id}
              question={question}
              onDelete={() =>
                setQuestions(questions.filter((item) => item.id !== id))
              }
            />
          ))}
        </div>
      </SortableContext>
    </DndContext>
  );
};

export const Sortable: Story = {
  render: (args) => <SortableQuestions {...args} />,
  parameters: {
    docs: {
      description: {
        story:
          "Dragging a handle with the pointer, or Space and the arrow keys, reorders the cards. The application provides the dnd-kit `DndContext` and `SortableContext`. The delete button removes its card.",
      },
    },
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const handles = canvas.getAllByRole("button", {
      name: "Drag to reorder the question",
    });
    handles[0].focus();
    await userEvent.keyboard("[Space][ArrowDown][Space]");
    const questions = canvas
      .getAllByRole("textbox", { name: "Question" })
      .map((input) => (input as HTMLInputElement).value);
    await expect(questions[0]).toBe(initialQuestions[1].question);
    await expect(questions[1]).toBe(initialQuestions[0].question);
    await userEvent.click(canvas.getAllByLabelText("Delete question")[0]);
    await expect(canvas.getAllByLabelText("Delete question")).toHaveLength(
      initialQuestions.length - 1,
    );
  },
};
