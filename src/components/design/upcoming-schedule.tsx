import type { FC, ReactNode } from 'react';
import { cn } from '@/utils/cn';

type UpcomingScheduleProps = {
  icon?: ReactNode;
  title?: string;
  time?: string;
  location?: string;
  iconBgColor?: string;
  iconColor?: string;
  meetingType?: 'meeting' | 'demo' | 'call' | 'review';
};

const UpcomingSchedule: FC<UpcomingScheduleProps> = ({
  icon,
  title,
  location,
  time,
  iconBgColor,
  iconColor,
  meetingType = 'meeting',
}) => {
  // Xác định màu sắc dựa trên meetingType
  const getColors = (type: string) => {
    switch (type) {
      case 'meeting':
        return {
          bgColor: 'bg-blue-50',
          iconBg: 'bg-blue-500',
          iconColor: 'text-white',
          textColor: 'text-blue-900',
          subtextColor: 'text-blue-600',
        };
      case 'demo':
        return {
          bgColor: 'bg-green-50',
          iconBg: 'bg-green-500',
          iconColor: 'text-white',
          textColor: 'text-green-900',
          subtextColor: 'text-green-600',
        };
      case 'call':
        return {
          bgColor: 'bg-purple-50',
          iconBg: 'bg-purple-500',
          iconColor: 'text-white',
          textColor: 'text-purple-900',
          subtextColor: 'text-purple-600',
        };
      case 'review':
        return {
          bgColor: 'bg-blue-50',
          iconBg: 'bg-blue-500',
          iconColor: 'text-white',
          textColor: 'text-blue-900',
          subtextColor: 'text-blue-600',
        };
      default:
        return {
          bgColor: 'bg-gray-50',
          iconBg: 'bg-gray-500',
          iconColor: 'text-white',
          textColor: 'text-gray-900',
          subtextColor: 'text-gray-600',
        };
    }
  };

  const colors = getColors(meetingType);

  return (
    <div
      className={cn('flex items-center gap-3 p-3 rounded-lg', colors.bgColor)}
    >
      <div
        className={cn(
          'w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0',
          iconBgColor || colors.iconBg,
        )}
      >
        <div className={cn(iconColor || colors.iconColor)}>{icon}</div>
      </div>
      <div className="flex-1 min-w-0">
        <p className={cn('text-sm font-semibold mb-1', colors.textColor)}>
          {title}
        </p>
        <p className={cn('text-xs', colors.subtextColor)}>
          {time}
          {' '}
          •
          {location}
        </p>
      </div>
    </div>
  );
};

export default UpcomingSchedule;
