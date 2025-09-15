'use client';
import type { SalesActivityCardData } from '@/types/kanban';
import type { FC } from 'react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/shadcn-ui/dropdown-menu';
import { cn } from '@/utils/cn';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import {
  FaCalendarAlt,
  FaComment,
  FaDollarSign,
  FaEdit,
  FaEnvelope,
  FaEye,
  FaPhone,
  FaTag,
  FaTrash,
} from 'react-icons/fa';
import { FiMoreVertical } from 'react-icons/fi';
import ImageCustom from '../ui/image-custom';

type KanbanLeadCardProps = {
  card: SalesActivityCardData;
  handleDelete?: () => void;
  handleForm?: () => void;
};

const KanbanLeadCard: FC<KanbanLeadCardProps> = ({
  card,
  handleDelete,
  handleForm,
}) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: card.id,
    data: {
      type: 'Card',
      card,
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

  const tagColorToDotColor: { [key: string]: string } = {
    'bg-blue-200 text-blue-800': 'bg-blue-500',
    'bg-purple-200 text-purple-800': 'bg-purple-500',
    'bg-orange-200 text-orange-800': 'bg-orange-500',
    'bg-red-200 text-red-800': 'bg-red-500',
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
      {/* Card Header - Not draggable */}
      <div className="p-4 border-b border-gray-100 flex justify-between items-start">
        <div>
          <h4 className="font-bold text-gray-800">{card.title}</h4>
          <p className="text-sm text-gray-500">{card.company}</p>
        </div>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button
              type="button"
              onMouseDown={(e: React.MouseEvent) => e.stopPropagation()}
              className="text-gray-400 hover:text-gray-600 p-1 rounded-full"
            >
              <FiMoreVertical size={20} />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            align="end"
            onMouseDown={(e: React.MouseEvent) => e.stopPropagation()}
          >
            <DropdownMenuItem>
              <FaEye className="mr-2" />
              Xem chi tiết
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => handleForm?.()}>
              <FaEdit className="mr-2" />
              Chỉnh sửa
            </DropdownMenuItem>
            <DropdownMenuItem>
              <FaComment className="mr-2" />
              Thêm bình luận
            </DropdownMenuItem>
            <DropdownMenuItem
              className="text-red-500"
              onClick={() => handleDelete?.()}
            >
              <FaTrash className="mr-2" />
              Xóa
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      {/* Draggable Area */}
      <div {...attributes} {...listeners} className="cursor-grab flex-grow">
        {/* Card Body */}
        <div className="p-4 space-y-3">
          <div className="flex items-center text-sm text-gray-600">
            <FaDollarSign className="mr-3 text-gray-400" />
            <span className="font-semibold">
              {new Intl.NumberFormat('vi-VN', {
                style: 'currency',
                currency: 'VND',
              }).format(card.value)}
            </span>
          </div>
          <div className="flex items-center text-sm text-gray-600">
            <FaPhone className="mr-3 text-gray-400" />
            <span>{card.phone}</span>
          </div>
          <div className="flex items-center text-sm text-gray-600">
            <FaEnvelope className="mr-3 text-gray-400" />
            <span>{card.email}</span>
          </div>
          <div className="flex items-start text-sm text-gray-600">
            <FaTag className="mr-3 text-gray-400 mt-1" />
            <div className="flex flex-wrap gap-2">
              {card.tags.map(tag => (
                <span
                  key={tag.name}
                  className={cn(
                    'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium',
                    tag.color,
                  )}
                >
                  <span
                    className={cn(
                      'w-2 h-2 mr-1.5 rounded-full',
                      tagColorToDotColor[tag.color] || 'bg-gray-500',
                    )}
                  />
                  {tag.name}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Card Footer */}
        <div className="p-4 border-t border-gray-100 flex justify-between items-center">
          <div className="flex items-center text-sm text-gray-500">
            <FaCalendarAlt className="mr-2" />
            <span>{card.dueDate}</span>
          </div>
          <div className="flex items-center">
            <span className="text-sm font-semibold mr-2">
              {card.assignee.name}
            </span>
            <ImageCustom
              width={32}
              height={32}
              src={card.assignee.avatar ?? ''}
              alt={card.assignee.name}
              className="w-8 h-8 rounded-full"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default KanbanLeadCard;
