import type { FC } from 'react';
import type { ColorStyleType } from '@/types/color-style';
import { useState } from 'react';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/shadcn-ui/popover';
import { cn } from '@/utils/cn';
import { hexToRgba } from '@/utils/color';
import { formatDate } from '@/utils/kpi-data-transformers';

function isHexColor(color?: string): boolean {
  return !!color && color.startsWith('#') && (color.length === 7 || color.length === 4);
}

function formatTimestamp(timestamp?: string): string {
  if (!timestamp) {
    return 'Không xác định';
  }

  try {
    // Convert timestamp to number if it's a string
    const timestampNum = typeof timestamp === 'string' ? Number.parseInt(timestamp, 10) : timestamp;

    // Create date from timestamp (assuming it's in milliseconds)
    const date = new Date(timestampNum);

    if (Number.isNaN(date.getTime())) {
      return 'Không xác định';
    }

    return formatDate(date.toISOString());
  } catch {
    return 'Không xác định';
  }
}

type ImportantTasksProps = {
  title?: string;
  deadline?: string;
  priorityText?: string;
  color?: ColorStyleType | string;
  hiddenBold?: boolean;
};

const ImportantTasks: FC<ImportantTasksProps> = ({
  title,
  deadline,
  priorityText,
  color,
}) => {
  const [open, setOpen] = useState(false);
  const isHex = isHexColor(color);

  // Sử dụng trực tiếp color từ API hoặc fallback về logic cũ
  const useDirectColor = color && !isHex; // Sử dụng trực tiếp nếu có color và không phải hex

  // Xác định màu background dựa trên priority (fallback cho trường hợp cũ)
  const getBackgroundColor = (priorityText: string) => {
    switch (priorityText?.toLowerCase()) {
      case 'khẩn cấp':
        return 'bg-red-50';
      case 'cao':
        return 'bg-orange-50';
      case 'trung bình':
        return 'bg-yellow-50';
      default:
        return 'bg-blue-50';
    }
  };

  const getBorderColor = (priorityText: string) => {
    switch (priorityText?.toLowerCase()) {
      case 'khẩn cấp':
        return '#ef4444'; // red-500
      case 'cao':
        return '#f97316'; // orange-500
      case 'trung bình':
        return '#eab308'; // yellow-500
      default:
        return '#3b82f6'; // blue-500
    }
  };

  const getTextColor = (priorityText: string) => {
    switch (priorityText?.toLowerCase()) {
      case 'khẩn cấp':
        return 'text-red-900';
      case 'cao':
        return 'text-orange-900';
      case 'trung bình':
        return 'text-yellow-900';
      default:
        return 'text-blue-900';
    }
  };

  const getSubtextColor = (priorityText: string) => {
    switch (priorityText?.toLowerCase()) {
      case 'khẩn cấp':
        return 'text-red-600';
      case 'cao':
        return 'text-orange-600';
      case 'trung bình':
        return 'text-yellow-600';
      default:
        return 'text-blue-600';
    }
  };

  const getBadgeColor = (priorityText: string) => {
    switch (priorityText?.toLowerCase()) {
      case 'khẩn cấp':
        return 'bg-red-100 text-red-800';
      case 'cao':
        return 'bg-orange-100 text-orange-800';
      case 'trung bình':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-blue-100 text-blue-800';
    }
  };

  const borderColor = isHex ? color : (useDirectColor ? color : getBorderColor(priorityText || ''));
  const bgClass = isHex ? '' : (useDirectColor ? '' : getBackgroundColor(priorityText || ''));
  const textClass = isHex ? 'text-gray-900' : (useDirectColor ? 'text-gray-900' : getTextColor(priorityText || ''));
  const subtextClass = isHex ? 'text-gray-600' : (useDirectColor ? 'text-gray-600' : getSubtextColor(priorityText || ''));
  const badgeClass = isHex ? '' : (useDirectColor ? '' : getBadgeColor(priorityText || ''));

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <div
          className={cn(
            'p-4 rounded-lg border-l-4 relative cursor-pointer hover:shadow-md transition-shadow',
            bgClass,
          )}
          style={{
            borderLeftColor: borderColor,
            backgroundColor: isHex
              ? hexToRgba(color as string, 0.05)
              : (useDirectColor ? `color-mix(in srgb, ${color} 5%, transparent)` : undefined),
          }}
          onMouseEnter={() => setOpen(true)}
          onMouseLeave={() => setOpen(false)}
        >
          <div className="flex items-start justify-between">
            <div className="flex items-start space-x-3 flex-1">
              <div
                className="w-2 h-2 rounded-full mt-2 flex-shrink-0"
                style={{ backgroundColor: borderColor }}
              />
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-start mb-1 gap-2">
                  <p
                    className={cn('text-sm font-semibold ', textClass)}
                    title={title}
                  >
                    {title}
                  </p>
                  <span
                    className={cn('px-2 py-1 text-xs rounded font-medium flex-shrink-0 max-w-20 truncate text-center', badgeClass)}
                    style={isHex
                      ? { backgroundColor: hexToRgba(color as string, 0.2), color }
                      : (useDirectColor ? { backgroundColor: `color-mix(in srgb, ${color} 20%, transparent)`, color } : undefined)}
                    title={priorityText}
                  >
                    {priorityText}
                  </span>
                </div>
                <p className={cn('text-xs', subtextClass)}>
                  Deadline:
                  {' '}
                  {formatTimestamp(deadline)}
                </p>
              </div>
            </div>
          </div>
        </div>
      </PopoverTrigger>
      <PopoverContent
        className="w-80 p-4 bg-white border border-gray-200 shadow-lg rounded-lg"
        side="right"
        align="start"
        sideOffset={8}
        avoidCollisions={true}
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={() => setOpen(false)}
      >
        <div className="space-y-3">
          {/* Header */}
          <div className="flex items-start gap-3">
            <div
              className="w-3 h-3 rounded-full mt-1 flex-shrink-0"
              style={{ backgroundColor: borderColor }}
            />
            <div className="flex-1">
              <h3 className={cn('font-semibold text-sm', textClass)}>
                {title}
              </h3>
              <p className={cn('text-xs mt-1', subtextClass)}>
                Deadline:
                {' '}
                {formatTimestamp(deadline)}
              </p>
            </div>
            <span
              className={cn('px-2 py-1 text-xs rounded font-medium', badgeClass)}
              style={isHex
                ? { backgroundColor: hexToRgba(color as string, 0.2), color }
                : (useDirectColor ? { backgroundColor: `color-mix(in srgb, ${color} 20%, transparent)`, color } : undefined)}
            >
              {priorityText}
            </span>
          </div>

          {/* Additional Info */}
          <div className="border-t pt-3 space-y-2">
            <div className="text-xs text-gray-600">
              <strong>Trạng thái:</strong>
              {' '}
              Đang thực hiện
            </div>
            <div className="text-xs text-gray-600">
              <strong>Người phụ trách:</strong>
              {' '}
              Chưa phân công
            </div>
            <div className="text-xs text-gray-600">
              <strong>Mô tả:</strong>
              {' '}
              {title}
            </div>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
};

export default ImportantTasks;
