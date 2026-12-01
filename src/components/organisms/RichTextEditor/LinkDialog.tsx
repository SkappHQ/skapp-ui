import React, { FC, useState, useEffect, useRef } from "react";
import { InputField } from "../../molecules/InputField";
import { Button } from "../../atoms/Button";

interface LinkDialogProps {
  open: boolean;
  onClose: () => void;
  onSetLink: (url: string, text?: string) => void;
  currentUrl?: string;
  currentText?: string;
  anchorPosition?: { top: number; left: number };
  texts: {
    urlLabel: string;
    linkTextLabel: string;
    urlPlaceholder: string;
    linkTextPlaceholder: string;
    cancelButton: string;
    addButton: string;
    updateButton: string;
  };
}

const LinkDialog: FC<LinkDialogProps> = ({
  open,
  onClose,
  onSetLink,
  currentUrl = "",
  currentText = "",
  anchorPosition,
  texts,
}) => {
  const [url, setUrl] = useState(currentUrl);
  const [text, setText] = useState(currentText);
  const popupRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) {
      setUrl(currentUrl);
      setText(currentText);
    }
  }, [open, currentUrl, currentText]);

  useEffect(() => {
    if (!open) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (
        popupRef.current &&
        !popupRef.current.contains(event.target as Node)
      ) {
        onClose();
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [open, onClose]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (url.trim()) {
      onSetLink(url.trim(), text.trim());
      onClose();
    }
  };

  if (!open) return null;

  return (
    <div
      ref={popupRef}
      className="border-secondary-accent absolute z-50 inline-flex w-[400px] flex-col items-start justify-start rounded-3xl border bg-white px-4 pt-4 pb-4 shadow-lg"
      style={{
        top: anchorPosition?.top || 0,
        left: anchorPosition?.left || 0,
      }}
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <InputField
          label={texts.urlLabel}
          type="url"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder={texts.urlPlaceholder}
          variant="sm"
          required
          autoFocus
          fullWidth
        />

        <InputField
          label={texts.linkTextLabel}
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder={texts.linkTextPlaceholder}
          variant="sm"
          fullWidth
        />

        <div className="relative float-end flex h-11 gap-4 self-stretch">
          <Button type="button" onClick={onClose} variant="tertiary" size="sm">
            {texts.cancelButton}
          </Button>
          <Button type="submit" variant="primary" size="sm">
            {currentUrl ? texts.updateButton : texts.addButton}
          </Button>
        </div>
      </form>
    </div>
  );
};

export default LinkDialog;
