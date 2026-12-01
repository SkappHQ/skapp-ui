import React from "react";
import BasicModal, {
  DEFAULT_OVERLAY_Z_INDEX,
  DialogRole,
  ZIndex,
} from "../../atoms/BasicModal/BasicModal";
import { ButtonV2, ButtonV2Props } from "../../atoms/ButtonV2";
import { IconButton } from "../../atoms/IconButton";
import { CloseIcon } from "../../../icons";

/**
 * Props for SmallModal. `backdropVariant` sets the overlay style: "dark" for a solid overlay, "blur" for a frosted-glass effect.
 * `zIndex` controls overlay stacking: `backdrop` defaults to 1350 and `modal` defaults to 1400 (core drawer z-index is 1300).
 * `modalHeaderNode` replaces the default heading. To name the dialog and receive focus when it opens, the node must render an element with id `small-modal-title` and `tabIndex={-1}`.
 */
interface SmallModalProps {
  isOpen: boolean;
  onClose: () => void;
  modalHeader: string;
  modalHeaderNode?: React.ReactNode;
  content: React.ReactNode;
  className?: string;
  buttons?: {
    buttonLeft?: ButtonV2Props;
    buttonRight?: ButtonV2Props;
  };
  backdropVariant?: "dark" | "blur";
  zIndex?: ZIndex;
  closeButtonAriaLabel?: string;
  role?: DialogRole;
  hasDescription?: boolean;
}

const SmallModal: React.FC<SmallModalProps> = ({
  isOpen,
  onClose,
  modalHeader,
  modalHeaderNode,
  content,
  className,
  buttons,
  backdropVariant = "dark",
  zIndex,
  closeButtonAriaLabel,
  role = "dialog",
  hasDescription = false,
}) => {
  return (
    <BasicModal
      id="small-modal"
      isOpen={isOpen}
      backdropBlur={backdropVariant === "blur"}
      onClose={onClose}
      className={className ?? "w-[40vw] max-w-[600px] !rounded-2xl"}
      zIndex={{ ...DEFAULT_OVERLAY_Z_INDEX, ...zIndex }}
      role={role}
      hasDescription={hasDescription}
    >
      <div className="mx-auto flex w-full flex-col gap-6 p-5">
        {/* Header */}
        <div className="flex items-center justify-between">
          {modalHeaderNode ?? (
            <h1
              id="small-modal-title"
              tabIndex={-1}
              className="h1 outline-none"
            >
              {modalHeader}
            </h1>
          )}
          <IconButton
            icon={<CloseIcon className="text-black" />}
            isRounded
            variant="no-background"
            onClick={onClose}
            aria-label={closeButtonAriaLabel}
          />
        </div>

        {/* Content */}
        <div className="body1">{content}</div>

        {/* Action buttons */}
        {(buttons?.buttonLeft || buttons?.buttonRight) && (
          <div className="flex justify-end gap-3">
            {buttons?.buttonLeft && (
              <ButtonV2 size="md" {...buttons.buttonLeft} />
            )}
            {buttons?.buttonRight && (
              <ButtonV2 size="md" {...buttons.buttonRight} />
            )}
          </div>
        )}
      </div>
    </BasicModal>
  );
};

export default SmallModal;
export type { SmallModalProps };
