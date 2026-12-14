import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import React from "react";
import { IconButton } from "../../atoms";
import { DeleteButtonIcon, DragIcon } from "../../../icons";

export interface DraggableCardAriaLabels {
  dragHandle: string;
  delete: string;
}

/**
 * A bordered card with a drag handle on the left and a delete button on the right. It must be
 * rendered inside a dnd-kit `DndContext` and `SortableContext`, which report the new order; the card
 * holds no state.
 *
 * @param id - Unique id of the card inside its `SortableContext`
 * @param children - Content of the card
 * @param isDraggable - Whether the drag handle is shown and the card can be reordered
 * @param isDisabled - Disables the drag handle and the delete button
 * @param onDelete - Called when the delete button is clicked; without it the button is not shown
 * @param ariaLabels - ARIA labels of the drag handle and the delete button
 * @param className - Additional class names for the root element
 * @param rest - Other HTML attributes, applied to the root element
 * @returns TSX.Element - Rendered draggable card
 */
export interface DraggableCardProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "id"> {
  id: string;
  children: React.ReactNode;
  isDraggable?: boolean;
  isDisabled?: boolean;
  onDelete?: () => void;
  ariaLabels: DraggableCardAriaLabels;
  className?: string;
}

const DraggableCard: React.FC<DraggableCardProps> = ({
  id,
  children,
  isDraggable = true,
  isDisabled = false,
  onDelete,
  ariaLabels,
  className = "",
  style,
  ...rest
}) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id, disabled: isDisabled || !isDraggable });

  return (
    <div
      {...rest}
      ref={setNodeRef}
      style={{
        ...style,
        transform: CSS.Transform.toString(transform),
        transition,
      }}
      className={`relative flex items-start gap-4 ${isDragging ? "z-10 opacity-50" : ""} ${className}`}
    >
      {isDraggable && (
        <button
          type="button"
          disabled={isDisabled}
          aria-label={ariaLabels.dragHandle}
          {...attributes}
          {...listeners}
          className="flex cursor-grab pt-5 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <DragIcon />
        </button>
      )}

      <div className="border-secondary-accent flex min-w-0 flex-1 flex-col overflow-hidden rounded-lg border bg-white">
        {children}
      </div>

      {onDelete && (
        <div className="pt-5">
          <IconButton
            shape="rounded"
            variant="tertiary"
            icon={<DeleteButtonIcon width="16" height="16" />}
            disabled={isDisabled}
            aria-label={ariaLabels.delete}
            onClick={onDelete}
          />
        </div>
      )}
    </div>
  );
};

export default DraggableCard;
