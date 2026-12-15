import React, { useEffect, useRef } from "react";
import { Badge, Toggle } from "../../atoms";
import {
  DraggableCard,
  Dropdown,
  InputField,
  MultiSelectSearchDropdown,
  TextArea,
} from "../../molecules";
import { CloseIcon } from "../../../icons";

export type QuestionCardAnswerFormat = "options" | "text";

export interface QuestionCardTypeOption {
  id: string;
  label: string;
  value: string;
}

export interface QuestionCardOption {
  id: string;
  text: string;
}

export interface QuestionCardReviewType {
  id: string;
  label: string;
}

export interface QuestionCardReviewTypeTexts {
  label: string;
  placeholder: string;
  noOptions: string;
  all: string;
}

export interface QuestionCardMaxLengths {
  question?: number;
  option?: number;
}

export interface QuestionCardErrors {
  question?: string;
  options?: Record<string, string>;
}

export interface QuestionCardTexts {
  questionPlaceholder: string;
  optionPlaceholder: string;
  addOption: string;
  answerLabel: string;
  answerPlaceholder: string;
  reviewTypes?: QuestionCardReviewTypeTexts;
  required: string;
}

export interface QuestionCardAriaLabels {
  dragHandle: string;
  delete: string;
  question: string;
  type: string;
  option: string;
  removeOption: string;
  required: string;
}

/**
 * A card for one question of a form, either editable or read only. The card holds no state: the
 * parent owns the values, the option list and the validation. Dragging the handle reorders the card
 * inside a `QuestionCardList`, which reports the new order.
 *
 * @param id - Unique id of the question, used to order the card inside a `QuestionCardList`
 * @param type - Selected value of the answer type dropdown
 * @param typeOptions - Options of the answer type dropdown
 * Handlers for editing (`onTypeChange` to `onRequiredChange`) are used by the editable view only and can be left out when `isReadOnly`.
 *
 * @param onTypeChange - Called with the chosen type value; the parent also updates `answerFormat` to match
 * @param answerFormat - How the question is answered: "options" shows the option list, "text" shows a text answer preview
 * @param question - Question text
 * @param onQuestionChange - Called with the new question text
 * @param options - Answer options, shown when `answerFormat` is "options"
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
  answerFormat: QuestionCardAnswerFormat;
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

const withNumber = (template: string, number: number) =>
  template.replace(/\{number\}/g, String(number));

const QuestionCard: React.FC<QuestionCardProps> = ({
  id,
  type,
  typeOptions,
  onTypeChange,
  answerFormat,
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
  const hasOptions = answerFormat === "options";
  const removeButtons = useRef<(HTMLButtonElement | null)[]>([]);
  const pendingFocus = useRef<{ index: number; length: number } | null>(null);
  const canRemoveOption =
    minOptions === undefined || options.length > minOptions;
  const canAddOption = maxOptions === undefined || options.length < maxOptions;
  const rowCount = options.length + (canAddOption ? 1 : 0);

  useEffect(() => {
    const pending = pendingFocus.current;
    if (!pending) return;
    pendingFocus.current = null;
    if (options.length >= pending.length) return;
    removeButtons.current[Math.min(pending.index, options.length - 1)]?.focus();
  }, [options.length]);

  const typeLabel = typeOptions.find((option) => option.value === type)?.label;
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

  const answerPreview = (
    <TextArea
      aria-label={texts.answerLabel}
      rows={2}
      placeholder={texts.answerPlaceholder}
      disabled
      className="w-full"
    />
  );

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
        <div className="flex flex-col gap-3 px-4 py-3">
          <div className="flex items-center justify-between gap-3">
            <p className="subtitle1 text-black">
              {question}
              {isRequired && (
                <span
                  role="img"
                  aria-label={ariaLabels.required}
                  className="text-semantic-red-accent"
                >
                  {" "}
                  *
                </span>
              )}
            </p>
            <div className="flex shrink-0 items-center gap-3">
              <Badge
                size="sm"
                backgroundColor="bg-tertiary-background"
                textColor="text-secondary-text"
              >
                {typeLabel}
              </Badge>
              {reviewTypesText && (
                <Badge
                  size="sm"
                  backgroundColor="bg-tertiary-background"
                  textColor="text-secondary-text"
                >
                  {reviewTypesText}
                </Badge>
              )}
            </div>
          </div>
          {hasOptions ? (
            <ol className="flex flex-col">
              {options.map((option, index) => (
                <li key={option.id} className="flex items-center gap-2 py-2">
                  <span className="subtitle3 text-secondary-text w-6 text-center">
                    {index + 1}
                  </span>
                  <span className="body2 flex-1 text-black">{option.text}</span>
                </li>
              ))}
            </ol>
          ) : (
            answerPreview
          )}
        </div>
      ) : (
        <div className="flex flex-col gap-3 px-4 py-3">
          <div className="flex items-start gap-4">
            <div className="min-w-0 flex-1">
              <TextArea
                isAutoGrow
                rows={1}
                state={errors.question ? "error" : "default"}
                errorMessage={errors.question}
                maxLength={maxLengths.question}
                placeholder={texts.questionPlaceholder}
                value={question}
                onChange={(event) => onQuestionChange?.(event.target.value)}
                aria-label={ariaLabels.question}
                fieldClassName="min-h-12"
                className="w-full"
              />
            </div>
            <div className="w-1/5 max-w-44 min-w-36 shrink-0">
              <Dropdown
                variant="secondary"
                width="100%"
                className="rounded-lg"
                options={typeOptions}
                value={type}
                onChange={(value) => onTypeChange?.(value)}
                ariaLabel={ariaLabels.type}
              />
            </div>
          </div>
          {hasOptions ? (
            <div className="flex flex-col gap-2">
              {Array.from({ length: rowCount }, (_, index) => {
                const option = options[index];
                const optionError = option && errors.options?.[option.id];
                return (
                  <div
                    key={index}
                    className={`flex gap-2 ${optionError ? "items-start" : "items-center"}`}
                  >
                    <span
                      className={`subtitle3 text-secondary-text w-6 shrink-0 text-center ${optionError ? "mt-2.5" : ""}`}
                    >
                      {index + 1}
                    </span>
                    <div className="min-w-0 flex-1">
                      {option ? (
                        <InputField
                          variant="sm"
                          fullWidth
                          state={optionError ? "error" : "default"}
                          errorMessage={optionError}
                          maxLength={maxLengths.option}
                          placeholder={texts.optionPlaceholder}
                          value={option.text}
                          onChange={(event) =>
                            onOptionChange?.(option.id, event.target.value)
                          }
                          aria-label={withNumber(ariaLabels.option, index + 1)}
                        />
                      ) : (
                        <InputField
                          variant="sm"
                          fullWidth
                          maxLength={maxLengths.option}
                          placeholder={texts.addOption}
                          value=""
                          onChange={(event) =>
                            onAddOption?.(event.target.value)
                          }
                          aria-label={texts.addOption}
                        />
                      )}
                    </div>
                    {option ? (
                      <button
                        ref={(element) => {
                          removeButtons.current[index] = element;
                        }}
                        type="button"
                        aria-disabled={!canRemoveOption}
                        aria-label={withNumber(
                          ariaLabels.removeOption,
                          index + 1,
                        )}
                        onClick={() => {
                          if (!canRemoveOption) return;
                          if (onOptionRemove) {
                            pendingFocus.current = {
                              index,
                              length: options.length,
                            };
                          }
                          onOptionRemove?.(option.id);
                        }}
                        className={`focus-visible:ring-primary-accent flex size-5 shrink-0 cursor-pointer items-center justify-center rounded-full text-black focus-visible:ring-2 focus-visible:outline-none aria-disabled:cursor-not-allowed aria-disabled:opacity-50 ${optionError ? "mt-2.5" : ""}`}
                      >
                        <CloseIcon className="size-5" />
                      </button>
                    ) : (
                      <span className="size-5 shrink-0" aria-hidden />
                    )}
                  </div>
                );
              })}
            </div>
          ) : (
            answerPreview
          )}
          <div className="border-secondary-accent flex items-center justify-between gap-4 border-t pt-3">
            {reviewTypes.length > 0 && texts.reviewTypes && (
              <div className="flex items-center gap-2">
                <span className="body2 text-black">
                  {texts.reviewTypes.label}
                </span>
                <MultiSelectSearchDropdown
                  className="min-w-41"
                  ariaLabel={texts.reviewTypes.label}
                  options={reviewTypes.map(({ id, label }) => ({
                    value: id,
                    label,
                  }))}
                  selectedValues={selectedReviewTypes}
                  onChange={(values) => onReviewTypesChange?.(values)}
                  texts={{
                    placeholder: texts.reviewTypes.placeholder,
                    selectedCount: reviewTypesText,
                    noOptions: texts.reviewTypes.noOptions,
                  }}
                />
              </div>
            )}
            <div className="ml-auto flex items-center gap-2">
              <span className="body2 text-black">{texts.required}</span>
              <Toggle
                checked={isRequired}
                onChange={(checked) => onRequiredChange?.(checked)}
                ariaLabel={texts.required}
              />
            </div>
          </div>
        </div>
      )}
    </DraggableCard>
  );
};

export default QuestionCard;
