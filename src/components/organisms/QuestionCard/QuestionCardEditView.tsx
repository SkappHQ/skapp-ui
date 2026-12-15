import React, { useEffect, useRef } from "react";
import { Toggle } from "../../atoms";
import { Dropdown, MultiSelectSearchDropdown, TextArea } from "../../molecules";
import QuestionCardAnswerPreview from "./QuestionCardAnswerPreview";
import QuestionCardOptionRow from "./QuestionCardOptionRow";
import {
  QuestionCardAriaLabels,
  QuestionCardErrors,
  QuestionCardMaxLengths,
  QuestionCardOption,
  QuestionCardReviewType,
  QuestionCardTexts,
  QuestionCardTypeOption,
} from "./types";

interface QuestionCardEditViewProps {
  question: string;
  onQuestionChange?: (question: string) => void;
  type: string;
  typeOptions: QuestionCardTypeOption[];
  onTypeChange?: (type: string) => void;
  hasOptions: boolean;
  options: QuestionCardOption[];
  onOptionChange?: (id: string, text: string) => void;
  onOptionRemove?: (id: string) => void;
  onAddOption?: (text: string) => void;
  minOptions?: number;
  maxOptions?: number;
  reviewTypes: QuestionCardReviewType[];
  selectedReviewTypes: string[];
  onReviewTypesChange?: (selectedReviewTypes: string[]) => void;
  reviewTypesText: string;
  isRequired: boolean;
  onRequiredChange?: (isRequired: boolean) => void;
  maxLengths: QuestionCardMaxLengths;
  errors: QuestionCardErrors;
  texts: QuestionCardTexts;
  ariaLabels: QuestionCardAriaLabels;
}

const QuestionCardEditView: React.FC<QuestionCardEditViewProps> = ({
  question,
  onQuestionChange,
  type,
  typeOptions,
  onTypeChange,
  hasOptions,
  options,
  onOptionChange,
  onOptionRemove,
  onAddOption,
  minOptions,
  maxOptions,
  reviewTypes,
  selectedReviewTypes,
  onReviewTypesChange,
  reviewTypesText,
  isRequired,
  onRequiredChange,
  maxLengths,
  errors,
  texts,
  ariaLabels,
}) => {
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

  return (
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
            fieldClassName="min-h-12 justify-center"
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
            return (
              <QuestionCardOptionRow
                key={index}
                index={index}
                option={option}
                error={option && errors.options?.[option.id]}
                maxLength={maxLengths.option}
                canRemove={canRemoveOption}
                onChange={(id, text) => onOptionChange?.(id, text)}
                onAdd={(text) => onAddOption?.(text)}
                onRemove={(id, removedIndex) => {
                  if (onOptionRemove) {
                    pendingFocus.current = {
                      index: removedIndex,
                      length: options.length,
                    };
                  }
                  onOptionRemove?.(id);
                }}
                removeButtonRef={(element) => {
                  removeButtons.current[index] = element;
                }}
                texts={texts}
                ariaLabels={ariaLabels}
              />
            );
          })}
        </div>
      ) : (
        <QuestionCardAnswerPreview texts={texts} />
      )}
      <div className="border-secondary-accent flex items-center justify-between gap-4 border-t pt-3">
        {reviewTypes.length > 0 && texts.reviewTypes && (
          <div className="flex items-center gap-2">
            <span className="body2 text-black">{texts.reviewTypes.label}</span>
            <MultiSelectSearchDropdown
              className="min-w-41"
              ariaLabel={texts.reviewTypes.label}
              options={reviewTypes.map(({ id, label }) => ({
                value: id,
                label,
              }))}
              selectedValues={selectedReviewTypes}
              onChange={(values) => onReviewTypesChange?.(values)}
              selectedText={reviewTypesText}
              texts={{
                placeholder: texts.reviewTypes.placeholder,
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
  );
};

export default QuestionCardEditView;
