import React, { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "storybook/test";
import { Badge } from "../../atoms";
import { MultiSelectSearchDropdown } from "../../molecules";
import QuestionCardList from "./QuestionCardList";
import QuestionCard, {
  QuestionCardOption,
  QuestionCardProps,
} from "./QuestionCard";

const typeOptions: QuestionCardProps["typeOptions"] = [
  { id: "multiple-choice", label: "Multiple choice", value: "multiple-choice" },
  { id: "text-answer", label: "Text answer", value: "text-answer" },
];

const audienceOptions = [
  { value: "employee", label: "Employee" },
  { value: "peer", label: "Peer" },
  { value: "supervisor", label: "Supervisor" },
];

const getAudienceTexts = (count: number) => ({
  placeholder: "Select",
  selectedCount:
    count === 1
      ? "{count} review type selected"
      : "{count} review types selected",
  noOptions: "No options available",
});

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
  answerPlaceholder: "Reviewers type their answer here",
  commentLabel: "Reviewer comment",
  commentPlaceholder: "Add a comment",
  allowComment: "Allow a comment",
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

const getAudienceText = (audience: string[]) =>
  audience.length === audienceOptions.length
    ? "Everyone"
    : audienceOptions
        .filter((option) => audience.includes(option.value))
        .map((option) => option.label)
        .join(", ");

const AudienceBadge = ({ audience }: { audience: string[] }) => (
  <Badge
    size="sm"
    backgroundColor="bg-tertiary-background"
    textColor="text-secondary-text"
  >
    {getAudienceText(audience)}
  </Badge>
);

const AudienceDropdown = ({
  audience,
  onChange,
}: {
  audience: string[];
  onChange: (audience: string[]) => void;
}) => (
  <div className="w-52">
    <MultiSelectSearchDropdown
      options={audienceOptions}
      selectedValues={audience}
      onChange={onChange}
      texts={getAudienceTexts(audience.length)}
      ariaLabel="Answered by"
    />
  </div>
);

/** The card holds no state, so each story keeps the values here the way a parent would */
const ControlledQuestionCard = ({
  hasAudience = true,
  ...args
}: QuestionCardProps & { hasAudience?: boolean }) => {
  const [type, setType] = useState(args.type);
  const [question, setQuestion] = useState(args.question);
  const [options, setOptions] = useState(args.options);
  const [audience, setAudience] = useState(["employee", "supervisor"]);
  const [isRequired, setIsRequired] = useState(args.isRequired);
  const [isCommentAllowed, setIsCommentAllowed] = useState(
    args.isCommentAllowed,
  );

  return (
    <QuestionCard
      {...args}
      type={type}
      onTypeChange={setType}
      answerFormat={type === "text-answer" ? "text" : "options"}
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
      onAddOption={() =>
        setOptions((previous) => [
          ...previous,
          {
            id: String(
              Math.max(0, ...previous.map(({ id }) => Number(id))) + 1,
            ),
            text: "",
          },
        ])
      }
      headerContent={
        hasAudience ? (
          <AudienceDropdown audience={audience} onChange={setAudience} />
        ) : undefined
      }
      isRequired={isRequired}
      onRequiredChange={setIsRequired}
      isCommentAllowed={isCommentAllowed}
      onCommentAllowedChange={setIsCommentAllowed}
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
          "A card for one question of a form, editable or read only. It holds no state: the parent owns the values, the option list and the validation. Inside a `QuestionCardList` its handle reorders it with the pointer or the keyboard. The editable header takes extra controls through `headerContent`, and the read only header through `readOnlyHeaderContent`. The stories keep the type, question, options, required and comment values in their own state, so changing those controls in the panel has no effect after the story has loaded.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    id: {
      control: { type: "text" },
      description:
        "Unique id of the question, used to order the card inside a `QuestionCardList`",
    },
    type: {
      control: { type: "select" },
      options: ["multiple-choice", "text-answer"],
      description: "Selected value of the answer type dropdown",
    },
    typeOptions: {
      control: { type: "object" },
      description: "Options of the answer type dropdown",
    },
    answerFormat: {
      control: { type: "select" },
      options: ["options", "text"],
      description:
        "How the question is answered: the option list or a text answer",
    },
    question: {
      control: { type: "text" },
      description: "Question text",
    },
    options: {
      control: { type: "object" },
      description: "Answer options, shown when `answerFormat` is 'options'",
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
    isCommentAllowed: {
      control: { type: "boolean" },
      description: "Whether the question takes a comment",
    },
    showCommentToggle: {
      control: { type: "boolean" },
      description:
        "Whether the 'Allow a comment' toggle is shown in the footer",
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
    headerContent: {
      control: false,
      description: "Extra controls shown after the type dropdown when editing",
    },
    readOnlyHeaderContent: {
      control: false,
      description: "Extra content shown after the type badge when read only",
    },
    className: {
      control: { type: "text" },
      description: "Additional class names for the root element",
    },
  },
  args: {
    id: "question-1",
    type: "multiple-choice",
    answerFormat: "options",
    typeOptions,
    question: "What is one thing this person could improve?",
    options: initialOptions,
    isRequired: false,
    isCommentAllowed: false,
    texts,
    ariaLabels,
    readOnlyHeaderContent: (
      <AudienceBadge audience={["employee", "supervisor"]} />
    ),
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
          "Editable multiple choice question. Removing an option moves focus to the next remove button, so keyboard users keep their place.",
      },
    },
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByLabelText("Remove option 2"));
    await expect(canvas.getByLabelText("Remove option 2")).toHaveFocus();
  },
};

export const TextAnswer: Story = {
  args: { type: "text-answer", answerFormat: "text" },
};

export const WithoutHeaderContent: Story = {
  render: (args) => <ControlledQuestionCard {...args} hasAudience={false} />,
  parameters: {
    docs: {
      description: {
        story:
          "With nothing passed as `headerContent`, the header has only the question and the answer type.",
      },
    },
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.queryByRole("combobox")).toBeNull();
  },
};

export const MinOptionsReached: Story = {
  args: { minOptions: 2, options: initialOptions.slice(0, 3) },
  parameters: {
    docs: {
      description: {
        story:
          "At `minOptions` the remove buttons are disabled and focus moves to 'Add option'; they return when an option is added.",
      },
    },
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByLabelText("Remove option 3"));
    await expect(canvas.getByLabelText("Remove option 1")).toBeDisabled();
    await expect(
      canvas.getByRole("button", { name: "Add option" }),
    ).toHaveFocus();
    await userEvent.click(canvas.getByText("Add option"));
    await expect(canvas.getByLabelText("Remove option 1")).toBeEnabled();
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
    await expect(canvas.queryByText("Add option")).toBeNull();
    await userEvent.click(canvas.getByLabelText("Remove option 1"));
    await expect(canvas.getByText("Add option")).toBeVisible();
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
  args: { isReadOnly: true, isRequired: true, isCommentAllowed: true },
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
    answerFormat: "text",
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
          "Used on its own, outside a `QuestionCardList`, the card hides its drag handle.",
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
  return (
    <QuestionCardList
      questionIds={questions.map(({ id }) => id)}
      onReorder={(ids) =>
        setQuestions(
          ids.flatMap((id) =>
            questions.filter((question) => question.id === id),
          ),
        )
      }
      texts={{
        keyboardInstructions:
          "Press space to pick up the question, use the arrow keys to move it and press space again to drop it",
        pickedUp: "Picked up question {position} of {total}",
        moved: "Moved to position {position} of {total}",
        dropped: "Dropped at position {position} of {total}",
        cancelled:
          "Move cancelled, question back at position {position} of {total}",
      }}
    >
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
    </QuestionCardList>
  );
};

export const Sortable: Story = {
  render: (args) => <SortableQuestions {...args} />,
  parameters: {
    docs: {
      description: {
        story:
          "Dragging a handle with the pointer, or Space and the arrow keys, reorders the cards inside a `QuestionCardList`. The delete button removes its card.",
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
