import type { ColorStyleType } from '@/types/color-style';
import type { FC, ReactNode } from 'react';
import { getColorStyle } from '@/helpers/color-style';
import { cn } from '@/utils/cn';

type UpcomingScheduleProps = {
  color?: ColorStyleType;
  icon?: ReactNode;
  title?: string;
  time?: string;
  location?: string;
};

const UpcomingSchedule: FC<UpcomingScheduleProps> = ({ color, icon, title, location, time }) => {
  const { bg, subtext, text, iconBg } = getColorStyle(color);
  return (
    <div className={cn('flex items-center space-x-3 p-2 rounded-lg', bg)}>
      <div className={cn(`w-8 h-8 rounded-lg flex items-center justify-center`, iconBg)}>
        {icon}
      </div>
      <div className="flex-1">
        <p className={cn(`text-sm font-medium`, text)}>{title}</p>
        <p className={cn('text-xs', subtext)}>
          {time}
          {' '}
          •
          {' '}
          {location}
        </p>
      </div>
    </div>
  );
};

export default UpcomingSchedule;
