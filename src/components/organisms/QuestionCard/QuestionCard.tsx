import React, { useEffect, useId, useRef } from "react";
import { Badge, NumberMarker, Toggle } from "../../atoms";
import { DraggableCard, Dropdown, InputField, TextArea } from "../../molecules";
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
  commentLabel: string;
  commentPlaceholder: string;
  allowComment: string;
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
 * Handlers for editing (`onTypeChange` to `onCommentAllowedChange`) are used by the editable view only and can be left out when `isReadOnly`.
 *
 * @param onTypeChange - Called with the chosen type value; the parent also updates `answerFormat` to match
 * @param answerFormat - How the question is answered: "options" shows the option list, "text" shows a text answer preview
 * @param question - Question text
 * @param onQuestionChange - Called with the new question text
 * @param options - Answer options, shown when `answerFormat` is "options"
 * @param onOptionChange - Called with the option id and its new text
 * @param onOptionRemove - Called with the id of the option to remove
 * @param onAddOption - Called when the "Add option" row is clicked
 * @param minOptions - Fewest options the question can have; the remove buttons are disabled at this count. Left out, there is no limit
 * @param maxOptions - Most options the question can have; the "Add option" row is hidden once it is reached. Left out, there is no limit
 * @param headerContent - Extra controls shown after the type dropdown in the editable header, e.g. another dropdown; the parent sizes and wires them
 * @param readOnlyHeaderContent - Extra content shown after the type badge in the read only header, e.g. a badge
 * @param isRequired - Whether the question must be answered
 * @param onRequiredChange - Called with the new required value
 * @param isCommentAllowed - Whether the question takes a comment, which shows the comment field
 * @param onCommentAllowedChange - Called with the new comment value
 * @param showCommentToggle - Whether the "Allow a comment" toggle is shown in the footer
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
  onAddOption?: () => void;
  minOptions?: number;
  maxOptions?: number;
  headerContent?: React.ReactNode;
  readOnlyHeaderContent?: React.ReactNode;
  isRequired: boolean;
  onRequiredChange?: (isRequired: boolean) => void;
  isCommentAllowed: boolean;
  onCommentAllowedChange?: (isCommentAllowed: boolean) => void;
  showCommentToggle?: boolean;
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

const PreviewField: React.FC<{
  label: string;
  placeholder: string;
  isTall?: boolean;
  className?: string;
}> = ({ label, placeholder, isTall = false, className = "" }) => {
  const labelId = useId();
  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      <span id={labelId} className="body3 text-disabled-text">
        {label}
      </span>
      <TextArea
        aria-labelledby={labelId}
        rows={isTall ? 2 : 1}
        placeholder={placeholder}
        disabled
        className="w-full"
      />
    </div>
  );
};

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
  headerContent,
  readOnlyHeaderContent,
  isRequired,
  onRequiredChange,
  isCommentAllowed,
  onCommentAllowedChange,
  showCommentToggle = true,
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
  const addOptionButton = useRef<HTMLButtonElement>(null);
  const pendingFocus = useRef<{
    kind: "remove" | "add";
    index: number;
    length: number;
  } | null>(null);
  const canRemoveOption =
    minOptions === undefined || options.length > minOptions;
  const canAddOption = maxOptions === undefined || options.length < maxOptions;

  useEffect(() => {
    const pending = pendingFocus.current;
    if (!pending) return;
    pendingFocus.current = null;
    if (pending.kind === "remove") {
      if (options.length >= pending.length) return;
      const nextButton =
        removeButtons.current[Math.min(pending.index, options.length - 1)];
      if (nextButton && !nextButton.disabled) nextButton.focus();
      else addOptionButton.current?.focus();
    } else if (options.length > pending.length && !addOptionButton.current) {
      removeButtons.current[options.length - 1]?.focus();
    }
  }, [options.length]);

  const typeLabel = typeOptions.find((option) => option.value === type)?.label;

  const commentField = hasOptions && isCommentAllowed && (
    <PreviewField
      label={texts.commentLabel}
      placeholder={texts.commentPlaceholder}
      isTall={isReadOnly}
      className={isReadOnly ? "" : "pl-9"}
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
        <>
          <div className="flex items-center justify-between gap-3 px-4 py-3">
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
              {readOnlyHeaderContent}
            </div>
          </div>
          <div className="flex flex-col px-4 pb-3">
            {hasOptions ? (
              <ol className="flex flex-col">
                {options.map((option, index) => (
                  <li key={option.id} className="flex items-center gap-3 py-2">
                    <NumberMarker number={index + 1} />
                    <span className="body2 flex-1 text-black">
                      {option.text}
                    </span>
                  </li>
                ))}
              </ol>
            ) : (
              <PreviewField
                label={texts.answerLabel}
                placeholder={texts.answerPlaceholder}
                isTall
                className="py-1"
              />
            )}
            {commentField}
          </div>
        </>
      ) : (
        <div className="flex flex-col gap-3 px-4 py-3">
          <div className="flex items-start gap-4">
            <div className="min-w-0 flex-1">
              <InputField
                variant="md"
                fullWidth
                state={errors.question ? "error" : "default"}
                errorMessage={errors.question}
                maxLength={maxLengths.question}
                placeholder={texts.questionPlaceholder}
                value={question}
                onChange={(event) => onQuestionChange?.(event.target.value)}
                aria-label={ariaLabels.question}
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
            {headerContent && <div className="shrink-0">{headerContent}</div>}
          </div>
          <div className="flex flex-col gap-2">
            {hasOptions ? (
              <>
                {options.map((option, index) => {
                  const optionError = errors.options?.[option.id];
                  return (
                    <div
                      key={option.id}
                      className={`flex gap-3 ${optionError ? "items-start" : "items-center"}`}
                    >
                      <NumberMarker
                        number={index + 1}
                        className={optionError ? "mt-2" : ""}
                      />
                      <div className="min-w-0 flex-1">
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
                      </div>
                      <button
                        ref={(element) => {
                          removeButtons.current[index] = element;
                        }}
                        type="button"
                        disabled={!canRemoveOption}
                        aria-label={withNumber(
                          ariaLabels.removeOption,
                          index + 1,
                        )}
                        onClick={() => {
                          if (onOptionRemove) {
                            pendingFocus.current = {
                              kind: "remove",
                              index,
                              length: options.length,
                            };
                          }
                          onOptionRemove?.(option.id);
                        }}
                        className={`focus-visible:ring-primary-accent flex size-5 shrink-0 cursor-pointer items-center justify-center rounded-full text-black focus-visible:ring-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50 ${optionError ? "mt-2.5" : ""}`}
                      >
                        <CloseIcon className="size-5" />
                      </button>
                    </div>
                  );
                })}
                {canAddOption && (
                  <div className="flex items-center gap-3">
                    <NumberMarker number={options.length + 1} />
                    <button
                      ref={addOptionButton}
                      type="button"
                      onClick={() => {
                        pendingFocus.current = {
                          kind: "add",
                          index: options.length,
                          length: options.length,
                        };
                        onAddOption?.();
                      }}
                      className="bg-tertiary-background text-tertiary-text body2 focus-visible:ring-primary-accent min-w-0 flex-1 cursor-pointer rounded-lg border border-transparent px-4 py-2.5 text-left focus-visible:ring-2 focus-visible:outline-none"
                    >
                      {texts.addOption}
                    </button>
                    <span className="size-5 shrink-0" aria-hidden />
                  </div>
                )}
              </>
            ) : (
              <TextArea
                label={texts.answerLabel}
                placeholder={texts.answerPlaceholder}
                disabled
              />
            )}
            {commentField}
          </div>
          <div className="border-secondary-accent flex items-center justify-end gap-4 border-t pt-3">
            {showCommentToggle && hasOptions && (
              <div className="flex items-center gap-2">
                <span className="body2 text-black">{texts.allowComment}</span>
                <Toggle
                  checked={isCommentAllowed}
                  onChange={(checked) => onCommentAllowedChange?.(checked)}
                  ariaLabel={texts.allowComment}
                />
              </div>
            )}
            <div className="flex items-center gap-2">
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
