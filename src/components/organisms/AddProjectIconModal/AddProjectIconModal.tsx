import React from "react";
import { ButtonV2, ButtonV2Props } from "../../atoms/ButtonV2";
import { ButtonProps } from "../../atoms/Button";
import { Modal } from "../../molecules/Modal";
import { SelectableImageButton } from "../../atoms/SelectableImageButton";
import { AddTile } from "../../atoms/AddTile";

interface AddTileProps extends ButtonProps {
  error: boolean;
}

interface PrimaryButtonProps extends Omit<ButtonV2Props, "onClick"> {
  onClick?: ({
    event,
    selectedId,
  }: {
    event: React.MouseEvent<HTMLButtonElement>;
    selectedId: string | null;
  }) => void;
}

interface AddProjectIconModalProps {
  title: string;
  isOpen: boolean;
  showBackDrop?: boolean;
  onClose: () => void;
  icons: {
    id: string;
    src: string;
    alt: string;
    actionType: "edit" | "close" | "none";
    onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
    actionButtonAriaLabel?: string;
  }[];
  buttons?: {
    primary?: PrimaryButtonProps;
    secondary?: ButtonV2Props;
  };
  addTile?: AddTileProps;
  iconButtons?: {
    closeButton?: {
      ariaLabel?: string;
    };
  };
}

const AddProjectIconModal: React.FC<AddProjectIconModalProps> = ({
  isOpen,
  showBackDrop = true,
  title,
  onClose,
  icons,
  buttons,
  addTile = {
    error: false,
  },
  iconButtons,
}) => {
  const [selectedId, setSelectedId] = React.useState<string | null>(null);

  return (
    <Modal
      id="add-project-icon-modal"
      isOpen={isOpen}
      showBackDrop={showBackDrop}
      onClose={onClose}
      title={title}
      iconButtons={{
        closeButton: {
          isVisible: true,
          "aria-label": iconButtons?.closeButton?.ariaLabel,
          onClick: onClose,
          onKeyDown: (event) => {
            if (event.key === "Enter" || event.key === " ") {
              onClose();
            }
          },
        },
      }}
    >
      <div className="flex flex-wrap gap-7">
        {icons.map((icon) => (
          <SelectableImageButton
            key={icon.id}
            imageButton={{
              image: {
                src: icon.src,
                alt: icon.alt,
              },
              isSelected: selectedId === icon.id,
              onSelectionChange: (isSelected) => {
                setSelectedId(isSelected ? icon.id : null);
              },
            }}
            actionButton={{
              actionType: icon.actionType,
              onClick: icon.actionType !== "none" ? icon.onClick : undefined,
              ariaLabel: icon.actionButtonAriaLabel,
            }}
          />
        ))}
        {addTile?.onClick && <AddTile id={"add-project-icon"} {...addTile} />}
      </div>
      <div className="mt-6 flex flex-row justify-end gap-3">
        {buttons?.secondary && (
          <ButtonV2 variant="secondary" {...buttons.secondary} />
        )}
        {buttons?.primary && (
          <ButtonV2
            variant="primary"
            {...buttons.primary}
            onClick={
              buttons.primary.onClick
                ? (event: React.MouseEvent<HTMLButtonElement>) =>
                    buttons.primary?.onClick?.({ event, selectedId })
                : undefined
            }
          />
        )}
      </div>
    </Modal>
  );
};

export default AddProjectIconModal;
export type { AddProjectIconModalProps };
