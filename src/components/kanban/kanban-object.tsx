'use client';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { cn } from '@/utils/cn';

const KanbanObject = () => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: '',
    data: {
      type: 'Card',
    },
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1, // Thay đổi độ mờ khi kéo
    boxShadow: isDragging
      ? '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)'
      : 'none',
    transformOrigin: 'center center',
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={cn(
        'bg-white rounded-lg shadow-sm border border-gray-200 mb-4 flex flex-col',
        { 'ring-2 ring-blue-500 shadow-lg': isDragging },
      )}
    >
      <div
        {...attributes}
        {...listeners}
        className="cursor-grab flex-grow"
      >
      </div>
    </div>
  );
};

export default KanbanObject;
