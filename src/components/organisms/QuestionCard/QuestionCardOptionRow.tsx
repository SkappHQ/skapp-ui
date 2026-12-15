import React from "react";
import { InputField } from "../../molecules";
import { CloseIcon } from "../../../icons";
import {
  QuestionCardAriaLabels,
  QuestionCardOption,
  QuestionCardTexts,
} from "./types";

interface QuestionCardOptionRowProps {
  index: number;
  option?: QuestionCardOption;
  error?: string;
  maxLength?: number;
  canRemove: boolean;
  onChange: (id: string, text: string) => void;
  onAdd: (text: string) => void;
  onRemove: (id: string, index: number) => void;
  removeButtonRef: (element: HTMLButtonElement | null) => void;
  texts: Pick<QuestionCardTexts, "optionPlaceholder" | "addOption">;
  ariaLabels: Pick<QuestionCardAriaLabels, "option" | "removeOption">;
}

const withNumber = (template: string, number: number) =>
  template.replace(/\{number\}/g, String(number));

const QuestionCardOptionRow: React.FC<QuestionCardOptionRowProps> = ({
  index,
  option,
  error,
  maxLength,
  canRemove,
  onChange,
  onAdd,
  onRemove,
  removeButtonRef,
  texts,
  ariaLabels,
}) => (
  <div className={`flex gap-2 ${error ? "items-start" : "items-center"}`}>
    <span
      className={`subtitle3 text-secondary-text w-6 shrink-0 text-center ${error ? "mt-2.5" : ""}`}
    >
      {index + 1}
    </span>
    <div className="min-w-0 flex-1">
      {option ? (
        <InputField
          variant="sm"
          fullWidth
          state={error ? "error" : "default"}
          errorMessage={error}
          maxLength={maxLength}
          placeholder={texts.optionPlaceholder}
          value={option.text}
          onChange={(event) => onChange(option.id, event.target.value)}
          aria-label={withNumber(ariaLabels.option, index + 1)}
        />
      ) : (
        <InputField
          variant="sm"
          fullWidth
          maxLength={maxLength}
          placeholder={texts.addOption}
          value=""
          onChange={(event) => onAdd(event.target.value)}
          aria-label={texts.addOption}
        />
      )}
    </div>
    {option ? (
      <button
        ref={removeButtonRef}
        type="button"
        aria-disabled={!canRemove}
        aria-label={withNumber(ariaLabels.removeOption, index + 1)}
        onClick={() => {
          if (canRemove) onRemove(option.id, index);
        }}
        className={`focus-visible:ring-primary-accent flex size-5 shrink-0 cursor-pointer items-center justify-center rounded-full text-black focus-visible:ring-2 focus-visible:outline-none aria-disabled:cursor-not-allowed aria-disabled:opacity-50 ${error ? "mt-2.5" : ""}`}
      >
        <CloseIcon className="size-5" />
      </button>
    ) : (
      <span className="size-5 shrink-0" aria-hidden />
    )}
  </div>
);

export default QuestionCardOptionRow;
