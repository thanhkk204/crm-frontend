import type { ColorStyleType } from '@/types/color-style';
import type { FC, ReactNode } from 'react';
import { getColorStyle } from '@/helpers/color-style';
import { cn } from '@/utils/cn';
import IconWapper from './icon-wapper';
import TextDescription from './text-description';
import TextTitle from './text-title';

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
    <div className={cn('flex items-center gap-3 p-2 rounded-lg', bg)}>
      <IconWapper
        rounded="lg"
        className={iconBg}
      >
        {icon}
      </IconWapper>
      <div className="flex-1">
        <TextTitle className={cn('text-sm', text)}>{title}</TextTitle>
        <TextDescription className={cn('text-xs', subtext)}>
          {time}
          {' '}
          •
          {' '}
          {location}
        </TextDescription>
      </div>
    </div>
  );
};

export default UpcomingSchedule;
