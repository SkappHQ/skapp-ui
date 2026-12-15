import React from "react";
import { TextArea } from "../../molecules";
import { QuestionCardTexts } from "./types";

interface QuestionCardAnswerPreviewProps {
  texts: Pick<QuestionCardTexts, "answerLabel" | "answerPlaceholder">;
}

const QuestionCardAnswerPreview: React.FC<QuestionCardAnswerPreviewProps> = ({
  texts,
}) => (
  <TextArea
    aria-label={texts.answerLabel}
    rows={2}
    placeholder={texts.answerPlaceholder}
    disabled
    className="w-full"
  />
);

export default QuestionCardAnswerPreview;
