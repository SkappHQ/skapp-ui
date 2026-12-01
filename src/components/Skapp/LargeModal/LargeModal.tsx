import React from "react";
import BasicModal, {
  DialogRole,
  ZIndex,
} from "../../atoms/BasicModal/BasicModal";
import { ButtonV2, ButtonV2Props } from "../../atoms/ButtonV2";
import { IconButton } from "../../atoms/IconButton";
import { CloseIcon } from "../../../icons";

type ImagePosition = "left" | "right";
type BackdropVariant = "dark" | "blur";

/**
 * Props for LargeModal. `imagePosition` controls which side the image appears on ("left" or "right", defaults to "right").
 * `backdropVariant` sets the overlay style: "dark" for a solid overlay, "blur" for a frosted-glass effect.
 * `zIndex` controls overlay stacking: `backdrop` defaults to 1350 and `modal` defaults to 1400 (core drawer z-index is 1300).
 * `modalHeader` is optional; when omitted no `<h1>` is rendered and `ariaLabel` supplies the dialog's accessible name instead.
 */
interface LargeModalProps {
  isOpen: boolean;
  id: string;
  onClose: () => void;
  modalHeader?: string;
  content: React.ReactNode;
  className?: string;
  buttons?: {
    buttonLeft?: ButtonV2Props;
    buttonRight?: ButtonV2Props;
  };
  image?: React.ReactNode;
  imagePosition?: ImagePosition;
  backdropVariant?: BackdropVariant;
  zIndex?: ZIndex;
  closeButtonAriaLabel?: string;
  ariaLabel?: string;
  role?: DialogRole;
}

const LargeModal: React.FC<LargeModalProps> = ({
  isOpen,
  id,
  onClose,
  modalHeader,
  content,
  className,
  buttons,
  image,
  imagePosition = "right",
  backdropVariant = "dark",
  zIndex = {
    backdrop: 1350,
    modal: 1400,
  },
  closeButtonAriaLabel = "Close modal",
  ariaLabel,
  role = "dialog",
}) => {
  return (
    <BasicModal
      isOpen={isOpen}
      showBackDrop={Boolean(backdropVariant)}
      backdropBlur={backdropVariant === "blur"}
      id={id}
      onClose={onClose}
      className={
        className ??
        "relative h-[90vh] max-h-[650px] w-[90vw] max-w-[1100px] overflow-hidden"
      }
      zIndex={{
        backdrop: zIndex.backdrop, // core drawer z-index is 1300, so backdrop should be above that
        modal: zIndex.modal, // modal should be above backdrop
      }}
      ariaLabel={modalHeader ? undefined : ariaLabel}
      role={role}
    >
      <div className="absolute top-[25px] right-[20px]">
        <IconButton
          icon={<CloseIcon className="text-black" />}
          shape="rounded"
          variant="no-background"
          onClick={onClose}
          aria-label={closeButtonAriaLabel}
        />
      </div>

      <div className="flex h-full w-full flex-row">
        <div
          className={`flex h-full flex-col overflow-hidden p-6 ${image ? "w-1/2" : "w-full"} ${image && imagePosition === "left" ? "order-last" : ""}`}
        >
          {modalHeader && (
            <h1 id={`${id}-title`} className="h1 shrink-0">
              {modalHeader}
            </h1>
          )}

          <div
            id={`${id}-content`}
            className={`body1 flex-1 overflow-y-auto text-gray-700 ${modalHeader ? "mt-6" : ""}`}
          >
            {content}
          </div>

          {(buttons?.buttonLeft || buttons?.buttonRight) && (
            <div className="mt-8 flex shrink-0 gap-3">
              {buttons?.buttonLeft && (
                <ButtonV2 size="md" {...buttons.buttonLeft} />
              )}
              {buttons?.buttonRight && (
                <ButtonV2 size="md" {...buttons.buttonRight} />
              )}
            </div>
          )}
        </div>

        {image && <div className="h-full w-1/2 overflow-hidden">{image}</div>}
      </div>
    </BasicModal>
  );
};

export default LargeModal;
export type { LargeModalProps };
