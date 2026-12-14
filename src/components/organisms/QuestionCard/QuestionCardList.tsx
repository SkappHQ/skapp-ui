import {
  closestCenter,
  DndContext,
  DragEndEvent,
  DragOverEvent,
  DragStartEvent,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import React from "react";

/**
 * Lets the `QuestionCard`s inside it be reordered by their drag handles, with the pointer or the
 * keyboard. It holds no order itself: it reports the new order of the ids and the parent reorders
 * its own list.
 *
 * @param questionIds - Ids of the cards, in the order they are rendered
 * @param onReorder - Called with the ids in their new order after a card is dropped
 * @param texts - Text read to screen reader users: `keyboardInstructions` when a drag handle is focused, then `pickedUp`, `moved`, `dropped` and `cancelled` while dragging; these four take `{position}` and `{total}` placeholders
 * @param children - The `QuestionCard`s, each with an `id` from `questionIds`
 * @param className - Additional class names for the list element
 * @returns TSX.Element - Rendered sortable list
 */
export interface QuestionCardListTexts {
  keyboardInstructions: string;
  pickedUp: string;
  moved: string;
  dropped: string;
  cancelled: string;
}

export interface QuestionCardListProps {
  questionIds: string[];
  onReorder: (questionIds: string[]) => void;
  texts: QuestionCardListTexts;
  children: React.ReactNode;
  className?: string;
}

const QuestionCardList: React.FC<QuestionCardListProps> = ({
  questionIds,
  onReorder,
  texts,
  children,
  className = "",
}) => {
  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
  );

  const announce = (template: string, id: string | number) =>
    template
      .replace("{position}", String(questionIds.indexOf(String(id)) + 1))
      .replace("{total}", String(questionIds.length));

  const handleDragEnd = ({ active, over }: DragEndEvent) => {
    if (!over || active.id === over.id) return;
    onReorder(
      arrayMove(
        questionIds,
        questionIds.indexOf(String(active.id)),
        questionIds.indexOf(String(over.id)),
      ),
    );
  };

  const announcements = {
    onDragStart: ({ active }: DragStartEvent) =>
      announce(texts.pickedUp, active.id),
    onDragOver: ({ over }: DragOverEvent) =>
      over ? announce(texts.moved, over.id) : undefined,
    onDragEnd: ({ over, active }: DragEndEvent) =>
      announce(texts.dropped, over ? over.id : active.id),
    onDragCancel: ({ active }: DragEndEvent) =>
      announce(texts.cancelled, active.id),
  };

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragEnd={handleDragEnd}
      accessibility={{
        screenReaderInstructions: { draggable: texts.keyboardInstructions },
        announcements,
      }}
    >
      <SortableContext
        items={questionIds}
        strategy={verticalListSortingStrategy}
      >
        <div className={`flex flex-col gap-4 ${className}`}>{children}</div>
      </SortableContext>
    </DndContext>
  );
};

export default QuestionCardList;
