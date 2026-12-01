import React, { useState, useEffect } from "react";

export interface TruncatedTextProps {
  /** The text content to display */
  text: string;
  /** Unique key for managing expanded state */
  uniqueKey: string;
  /** Maximum number of lines before truncation */
  maxLines?: number;
  /** Custom class name for the text */
  className?: string;
  /** Custom text for read more button */
  readMoreText?: string;
  /** Custom text for read less button */
  readLessText?: string;
  /** Callback when expanded state changes */
  onExpandedChange?: (isExpanded: boolean) => void;
}

const TruncatedText: React.FC<TruncatedTextProps> = ({
  text,
  uniqueKey,
  maxLines = 3,
  className = "body2 font-medium",
  readMoreText = "Read more",
  readLessText = "Read less",
  onExpandedChange,
}) => {
  const [expandedValues, setExpandedValues] = useState<{
    [key: string]: boolean;
  }>({});
  const [showReadMore, setShowReadMore] = useState(false);
  const [textRef, setTextRef] = useState<HTMLSpanElement | null>(null);

  const isExpanded = expandedValues[uniqueKey] || false;

  const checkTextOverflow = (textRef: HTMLSpanElement | null): boolean => {
    if (!textRef) return false;

    const computedStyle = window.getComputedStyle(textRef);
    const lineHeight = parseFloat(computedStyle.lineHeight);

    const actualLineHeight = isNaN(lineHeight)
      ? parseFloat(computedStyle.fontSize) * 1.2
      : lineHeight;

    const maxHeight = actualLineHeight * maxLines;
    return textRef.scrollHeight > maxHeight;
  };

  const toggleExpanded = () => {
    const newIsExpanded = !isExpanded;
    setExpandedValues((prev) => ({
      ...prev,
      [uniqueKey]: newIsExpanded,
    }));
    onExpandedChange?.(newIsExpanded);
  };

  useEffect(() => {
    if (textRef) {
      setShowReadMore(checkTextOverflow(textRef));
    }
  }, [textRef, maxLines, text]);

  return (
    <div className="flex flex-col gap-1">
      <span
        ref={setTextRef}
        className={className}
        style={
          !isExpanded
            ? {
                display: "-webkit-box",
                WebkitLineClamp: maxLines,
                WebkitBoxOrient: "vertical",
                overflow: "hidden",
                wordBreak: "break-word",
              }
            : {
                wordBreak: "break-word",
              }
        }
      >
        {text}
      </span>
      {showReadMore && (
        <button
          onClick={toggleExpanded}
          className="cursor-pointer self-start text-sm text-blue-600 underline hover:text-blue-800"
        >
          {isExpanded ? readLessText : readMoreText}
        </button>
      )}
    </div>
  );
};

export default TruncatedText;
