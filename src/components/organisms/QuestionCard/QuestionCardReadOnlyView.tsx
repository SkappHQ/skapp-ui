import React from "react";
import { Badge } from "../../atoms";
import QuestionCardAnswerPreview from "./QuestionCardAnswerPreview";
import {
  QuestionCardAriaLabels,
  QuestionCardOption,
  QuestionCardTexts,
} from "./types";

interface QuestionCardReadOnlyViewProps {
  question: string;
  isRequired: boolean;
  typeLabel: React.ReactNode;
  reviewTypesText: string;
  hasOptions: boolean;
  options: QuestionCardOption[];
  texts: QuestionCardTexts;
  ariaLabels: QuestionCardAriaLabels;
}

const QuestionCardReadOnlyView: React.FC<QuestionCardReadOnlyViewProps> = ({
  question,
  isRequired,
  typeLabel,
  reviewTypesText,
  hasOptions,
  options,
  texts,
  ariaLabels,
}) => (
  <div className="flex flex-col gap-3 px-4 py-3">
    <div className="flex items-center justify-between gap-3">
      <p className="subtitle1 text-black">
        {question}
        {isRequired && (
          <span
            role="img"
            aria-label={ariaLabels.required}
            className="text-semantic-red-accent ml-1"
          >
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
      <QuestionCardAnswerPreview texts={texts} />
    )}
  </div>
);

export default QuestionCardReadOnlyView;
