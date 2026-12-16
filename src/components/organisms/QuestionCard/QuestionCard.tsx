import React from "react";
import { DraggableCard } from "../../molecules";
import QuestionCardEditView from "./QuestionCardEditView";
import QuestionCardReadOnlyView from "./QuestionCardReadOnlyView";
import {
  QuestionCardAriaLabels,
  QuestionCardErrors,
  QuestionCardMaxLengths,
  QuestionCardOption,
  QuestionCardReviewType,
  QuestionCardTexts,
  QuestionCardTypeOption,
} from "./types";

export type {
  QuestionCardAnswerFormat,
  QuestionCardAriaLabels,
  QuestionCardErrors,
  QuestionCardMaxLengths,
  QuestionCardOption,
  QuestionCardReviewType,
  QuestionCardReviewTypeTexts,
  QuestionCardTexts,
  QuestionCardTypeOption,
} from "./types";

/**
 * A card for one question of a form, either editable or read only. The card holds no state: the
 * parent owns the values, the option list and the validation. Dragging the handle reorders the card
 * inside a dnd-kit `DndContext` and `SortableContext`, which report the new order.
 *
 * @param id - Unique id of the question, used to order the card inside its `SortableContext`
 * @param type - Selected value of the answer type dropdown
 * @param typeOptions - Options of the answer type dropdown; each carries the `answerFormat` of that type, "options" for the option list or "text" for a text answer preview, so the card follows the selected type
 * Handlers for editing (`onTypeChange` to `onRequiredChange`) are used by the editable view only and can be left out when `isReadOnly`.
 *
 * @param onTypeChange - Called with the chosen type value
 * @param question - Question text
 * @param onQuestionChange - Called with the new question text
 * @param options - Answer options, shown when the selected type's `answerFormat` is "options"
 * @param onOptionChange - Called with the option id and its new text
 * @param onOptionRemove - Called with the id of the option to remove
 * @param onAddOption - Called with the text typed into the empty "Add option" row; the parent adds the option and the row moves down
 * @param minOptions - Fewest options the question can have; the remove buttons are disabled at this count. Left out, there is no limit
 * @param maxOptions - Most options the question can have; the "Add option" row is hidden once it is reached. Left out, there is no limit
 * @param reviewTypes - Reviewer types the question can be sent to, chosen in a multi-select dropdown in the footer, which shows the selected labels as comma separated text, or `texts.reviewTypes.all` when every type is selected. Left out, or without `texts.reviewTypes`, the footer has only the required toggle
 * @param selectedReviewTypes - Ids of the selected reviewer types
 * @param onReviewTypesChange - Called with the new list of selected reviewer type ids
 * @param isRequired - Whether the question must be answered
 * @param onRequiredChange - Called with the new required value
 * @param isReadOnly - Shows the question as a summary instead of editable fields
 * @param isDraggable - Whether the drag handle is shown and the card can be reordered
 * @param onDelete - Called when the delete button is clicked; without it the button is not shown
 * @param maxLengths - Most characters the question and each option accept
 * @param errors - Validation messages the parent supplies, for the question and, by option id, for the options
 * @param texts - All user-facing text
 * @param ariaLabels - All ARIA labels; `option` and `removeOption` take a `{number}` placeholder for the option position; `required` names the required star
 * @param className - Additional class names for the root element
 * @param rest - Other HTML attributes, applied to the root element
 * @returns TSX.Element - Rendered question card
 */
export interface QuestionCardProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "id" | "children"> {
  id: string;
  type: string;
  typeOptions: QuestionCardTypeOption[];
  onTypeChange?: (type: string) => void;
  question: string;
  onQuestionChange?: (question: string) => void;
  options: QuestionCardOption[];
  onOptionChange?: (id: string, text: string) => void;
  onOptionRemove?: (id: string) => void;
  onAddOption?: (text: string) => void;
  minOptions?: number;
  maxOptions?: number;
  reviewTypes?: QuestionCardReviewType[];
  selectedReviewTypes?: string[];
  onReviewTypesChange?: (selectedReviewTypes: string[]) => void;
  isRequired: boolean;
  onRequiredChange?: (isRequired: boolean) => void;
  isReadOnly?: boolean;
  isDraggable?: boolean;
  onDelete?: () => void;
  maxLengths?: QuestionCardMaxLengths;
  errors?: QuestionCardErrors;
  texts: QuestionCardTexts;
  ariaLabels: QuestionCardAriaLabels;
  className?: string;
}

const QuestionCard: React.FC<QuestionCardProps> = ({
  id,
  type,
  typeOptions,
  onTypeChange,
  question,
  onQuestionChange,
  options,
  onOptionChange,
  onOptionRemove,
  onAddOption,
  minOptions,
  maxOptions,
  reviewTypes = [],
  selectedReviewTypes = [],
  onReviewTypesChange,
  isRequired,
  onRequiredChange,
  isReadOnly = false,
  isDraggable = true,
  onDelete,
  maxLengths = {},
  errors = {},
  texts,
  ariaLabels,
  className = "",
  style,
  ...rest
}) => {
  const selectedType = typeOptions.find((option) => option.value === type);
  const hasOptions = selectedType?.answerFormat === "options";
  const isAllReviewTypesSelected =
    reviewTypes.length > 0 &&
    reviewTypes.every(({ id }) => selectedReviewTypes.includes(id));
  const selectedReviewTypesText = reviewTypes
    .filter((reviewType) => selectedReviewTypes.includes(reviewType.id))
    .map((reviewType) => reviewType.label)
    .join(", ");
  const reviewTypesText =
    isAllReviewTypesSelected && texts.reviewTypes
      ? texts.reviewTypes.all
      : selectedReviewTypesText;

  return (
    <DraggableCard
      {...rest}
      id={id}
      isDraggable={isDraggable}
      onDelete={onDelete}
      ariaLabels={ariaLabels}
      style={style}
      className={className}
    >
      {isReadOnly ? (
        <QuestionCardReadOnlyView
          question={question}
          isRequired={isRequired}
          typeLabel={selectedType?.label}
          reviewTypesText={reviewTypesText}
          hasOptions={hasOptions}
          options={options}
          texts={texts}
          ariaLabels={ariaLabels}
        />
      ) : (
        <QuestionCardEditView
          question={question}
          onQuestionChange={onQuestionChange}
          type={type}
          typeOptions={typeOptions}
          onTypeChange={onTypeChange}
          hasOptions={hasOptions}
          options={options}
          onOptionChange={onOptionChange}
          onOptionRemove={onOptionRemove}
          onAddOption={onAddOption}
          minOptions={minOptions}
          maxOptions={maxOptions}
          reviewTypes={reviewTypes}
          selectedReviewTypes={selectedReviewTypes}
          onReviewTypesChange={onReviewTypesChange}
          reviewTypesText={reviewTypesText}
          isRequired={isRequired}
          onRequiredChange={onRequiredChange}
          maxLengths={maxLengths}
          errors={errors}
          texts={texts}
          ariaLabels={ariaLabels}
        />
      )}
    </DraggableCard>
  );
};

export default QuestionCard;
