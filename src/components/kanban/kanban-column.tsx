'use client';
import type { Id, KanbanColumn as KanbanColumnType } from '@/types/kanban';
import { SortableContext, useSortable } from '@dnd-kit/sortable';
import { useMemo } from 'react';

type KanbanColumnProps<T extends { id: Id }> = {
  column: KanbanColumnType<T>;
  renderCard: (cardData: T) => React.ReactNode;
};

function KanbanColumn<T extends { id: Id }>({
  column,
  renderCard,
}: KanbanColumnProps<T>) {
  const cardsId = useMemo(() => {
    return column.cards.map(c => c.id);
  }, [column.cards]);

  const { setNodeRef } = useSortable({
    id: column.id,
    data: {
      type: 'Column',
      column,
    },
  });

  return (
    <div
      ref={setNodeRef}
      className="w-[350px] min-w-[350px] h-full flex flex-col bg-gray-100 rounded-lg"
    >
      <div className="bg-gray-200 text-md h-[60px] p-3 font-bold border-4 border-gray-100 rounded-lg flex items-center justify-between">
        <div className="flex gap-2">
          {column.title}
          <div className="flex justify-center items-center bg-gray-300 px-2 py-1 text-sm rounded-full">
            {column.cards.length}
          </div>
        </div>
      </div>

      <div className="flex flex-grow flex-col gap-4 p-2 overflow-x-hidden overflow-y-auto">
        <SortableContext items={cardsId}>
          {column.cards.map(card => renderCard(card))}
        </SortableContext>
      </div>
    </div>
  );
}

export default KanbanColumn;
