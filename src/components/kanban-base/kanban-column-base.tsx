'use client';
import type { FC, ReactNode } from 'react';
import { cn } from '@/utils/cn';
import { useDroppable } from '@dnd-kit/core';
import { SortableContext } from '@dnd-kit/sortable';
import { FaPlus } from 'react-icons/fa';
import { Button } from '../shadcn-ui/button';

export type KanbanColumnConfig = {
  id: string;
  title: string;
  color: {
    gradient: string;
    bg: string;
    border: string;
  };
};

export type KanbanColumnBaseProps = {
  column: KanbanColumnConfig;
  count: number;
  children: ReactNode;
  itemIds: string[];
  emptyMessage?: string;
  className?: string;
  onAddItem?: () => void;
};

const KanbanColumnBase: FC<KanbanColumnBaseProps> = ({
  column,
  count,
  children,
  itemIds,
  emptyMessage = 'Chưa có item nào',
  className,
  onAddItem,
}) => {
  const { setNodeRef, isOver } = useDroppable({
    id: column.id,
    data: { type: 'Column', column },
  });

  return (
    <div className={cn('flex flex-col min-w-[320px] max-w-[320px]', className)}>
      {/* Column Header */}
      <div className={cn(
        'rounded-t-xl p-4 border-b-2',
        column.color.bg,
        column.color.border,
      )}
      >
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-3">
            <div className={cn(
              'w-3 h-3 rounded-full bg-gradient-to-r shadow-sm',
              column.color.gradient,
            )}
            />
            <h3 className="font-semibold text-gray-800 text-lg">{column.title}</h3>
          </div>
          <div className={cn(
            'px-3 py-1 rounded-full text-sm font-bold shadow-sm text-gray-700',
            column.color.bg,
          )}
          >
            {count}
          </div>
        </div>
        {onAddItem && (
          <Button
            onClick={onAddItem}
            className="w-full mt-2 p-2 border-2 border-dashed border-gray-300 rounded-lg hover:border-gray-400 transition-colors flex items-center justify-center gap-2 text-gray-500 hover:text-gray-700"
          >
            <FaPlus size={14} />
            <span className="text-sm font-medium">Thêm mới</span>
          </Button>
        )}
      </div>

      {/* Column Body */}
      <div
        ref={setNodeRef}
        className={cn(
          'flex-1 p-4 rounded-b-xl border-2 border-t-0 min-h-[600px] transition-all duration-200',
          column.color.border,
          {
            'bg-blue-50/50 border-blue-300': isOver,
            'bg-white': !isOver,
          },
        )}
      >
        <SortableContext items={itemIds}>
          <div className="space-y-3">
            {children}
          </div>
        </SortableContext>

        {count === 0 && (
          <div className="flex flex-col items-center justify-center h-32 text-gray-400">
            <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center mb-3">
              <FaPlus size={20} />
            </div>
            <p className="text-sm font-medium">{emptyMessage}</p>
            <p className="text-xs">Kéo thả item vào đây</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default KanbanColumnBase;
