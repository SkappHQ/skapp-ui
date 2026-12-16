import type { DropdownOption } from "../../molecules/Dropdown/Dropdown";

export type QuestionCardAnswerFormat = "options" | "text";

export interface QuestionCardTypeOption extends DropdownOption {
  answerFormat: QuestionCardAnswerFormat;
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
