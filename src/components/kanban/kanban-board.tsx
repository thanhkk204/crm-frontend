'use client';

import type {
  Active,
  DragEndEvent,
  DragOverEvent,
  DragStartEvent,
} from '@dnd-kit/core';
import type { Id, KanbanColumn as KanbanColumnType } from '@/types/kanban';
import {
  DndContext,
  DragOverlay,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import { arrayMove, SortableContext } from '@dnd-kit/sortable';
import { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import KanbanColumn from './kanban-column';

type KanbanBoardProps<T extends { id: Id }> = {
  columns: KanbanColumnType<T>[];
  onColumnsChange: (columns: KanbanColumnType<T>[]) => void;
  renderCard: (cardData: T) => React.ReactNode;
};

function KanbanBoard<T extends { id: Id }>({
  columns: initialColumns,
  onColumnsChange,
  renderCard,
}: KanbanBoardProps<T>) {
  const [columns, setColumns] = useState<KanbanColumnType<T>[]>(initialColumns);
  const [active, setActive] = useState<Active | null>(null);

  useEffect(() => {
    // eslint-disable-next-line react-hooks-extra/no-direct-set-state-in-use-effect
    setColumns(initialColumns);
  }, [initialColumns]);

  const columnsId = useMemo(() => columns.map(col => col.id), [columns]);

  const activeCard = useMemo(() => {
    if (!active) {
      return null;
    }
    for (const column of columns) {
      const card = column.cards.find(c => c.id === active.id);
      if (card) {
        return card;
      }
    }
    return null;
  }, [active, columns]);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 10,
      },
    }),
  );

  const handleDragStart = (event: DragStartEvent) => {
    setActive(event.active);
  };

  const handleDragOver = (event: DragOverEvent) => {
    const { active, over } = event;
    if (!over) {
      return;
    }

    const activeId = active.id;
    const overId = over.id;

    if (activeId === overId) {
      return;
    }

    const isActiveACard = active.data.current?.type === 'Card';
    if (!isActiveACard) {
      return;
    }

    const activeColumn = columns.find(col =>
      col.cards.some(card => card.id === activeId),
    );
    const overColumn = columns.find(
      col =>
        col.id === overId || col.cards.some(card => card.id === overId),
    );

    if (!activeColumn || !overColumn || activeColumn.id === overColumn.id) {
      return;
    }

    const movedCard = activeColumn.cards.find(c => c.id === activeId);
    if (!movedCard) {
      return;
    }

    const newActiveCards = activeColumn.cards.filter(c => c.id !== activeId);
    const newOverCards = [...overColumn.cards];
    const isOverACard = over.data.current?.type === 'Card';

    if (isOverACard) {
      const overIndex = overColumn.cards.findIndex(c => c.id === overId);
      newOverCards.splice(overIndex, 0, movedCard);
    } else {
      newOverCards.push(movedCard);
    }

    const newColumns = columns.map((col) => {
      if (col.id === activeColumn.id) {
        return { ...col, cards: newActiveCards };
      }
      if (col.id === overColumn.id) {
        return { ...col, cards: newOverCards };
      }
      return col;
    });

    setColumns(newColumns);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    setActive(null);
    const { active, over } = event;
    if (!over) {
      return;
    }

    const activeId = active.id;
    const overId = over.id;

    if (activeId === overId) {
      return;
    }

    const activeColumn = columns.find(col =>
      col.cards.some(card => card.id === activeId),
    );
    const overColumn = columns.find(col =>
      col.cards.some(card => card.id === overId),
    );

    if (!activeColumn || !overColumn || activeColumn.id !== overColumn.id) {
      // This case is handled by onDragOver, but we trigger the final state update here
      onColumnsChange(columns);
      console.warn('Kanban data updated (cross-column):', columns);
      return;
    }

    const oldIndex = activeColumn.cards.findIndex(c => c.id === activeId);
    const newIndex = overColumn.cards.findIndex(c => c.id === overId);

    if (oldIndex !== -1 && newIndex !== -1) {
      const newCards = arrayMove(activeColumn.cards, oldIndex, newIndex);
      const newColumns = columns.map((col) => {
        if (col.id === activeColumn.id) {
          return { ...col, cards: newCards };
        }
        return col;
      });
      setColumns(newColumns);
      onColumnsChange(newColumns);
      console.warn('Kanban data updated (same-column):', newColumns);
    }
  };

  return (
    <DndContext
      sensors={sensors}
      onDragStart={handleDragStart}
      onDragOver={handleDragOver}
      onDragEnd={handleDragEnd}
    >
      <div className="flex gap-6 overflow-x-auto p-4">
        <SortableContext items={columnsId}>
          {columns.map(column => (
            <KanbanColumn
              key={column.id}
              column={column}
              renderCard={renderCard}
            />
          ))}
        </SortableContext>
      </div>
      {typeof document !== 'undefined'
        && createPortal(
          <DragOverlay>
            {activeCard ? renderCard(activeCard) : null}
          </DragOverlay>,
          document.body,
        )}
    </DndContext>
  );
}

export default KanbanBoard;
