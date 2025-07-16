'use client';
import type { FC, ReactNode } from 'react';
import { cn } from '@/utils/cn';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

export type KanbanCardBaseProps = {
  id: string;
  children: ReactNode;
  className?: string;
  statusColor?: string;
  isDraggable?: boolean;
  onEdit?: () => void;
  onDelete?: () => void;
};

const KanbanCardBase: FC<KanbanCardBaseProps> = ({
  id,
  children,
  className,
  statusColor = 'from-blue-500 to-blue-600',
  isDraggable = true,
}) => {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id,
    disabled: !isDraggable,
    data: { type: 'Card', id },
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.8 : 1,
    boxShadow: isDragging ? '0 20px 25px -5px rgba(0, 0, 0, 0.1)' : 'none',
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={cn(
        'bg-white rounded-xl shadow-sm border border-gray-100 mb-4 overflow-hidden',
        'hover:shadow-lg hover:border-gray-200 transition-all duration-300',
        'group cursor-pointer',
        { 'ring-2 ring-blue-400 shadow-xl scale-105': isDragging },
        className,
      )}
    >
      {/* Status indicator */}
      <div className={`h-1 bg-gradient-to-r ${statusColor}`} />

      {/* Card content */}
      <div {...(isDraggable ? { ...attributes, ...listeners } : {})} className="cursor-grab">
        {children}
      </div>
    </div>
  );
};

export default KanbanCardBase;
