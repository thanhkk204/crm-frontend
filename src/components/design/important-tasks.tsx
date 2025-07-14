import type { ColorStyleType } from '@/types/color-style';
import type { FC } from 'react';
import { getColorStyle } from '@/helpers/color-style';
import { cn } from '@/utils/cn';

type ImportantTasksProps = {
  title?: string;
  deadline?: string;
  priorityText?: string;
  color?: ColorStyleType;
  hiddenBold?: boolean;
};

const ImportantTasks: FC<ImportantTasksProps> = ({ title, deadline, priorityText, color, hiddenBold }) => {
  const { bg, subtext, text, border, dot, badge } = getColorStyle(color);
  return (
    <div className={cn('p-3 rounded-r-lg', bg, !hiddenBold && border, !hiddenBold && 'border-l-4')}>
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className={cn('w-2 h-2 rounded-full', dot)}></div>
          <div>
            <p className={cn('text-sm font-bold', text)}>{title}</p>
            <p className={cn('text-xs', subtext)}>
              Deadline:
              {' '}
              {deadline}
            </p>
          </div>
        </div>
        <span className={cn('px-2 py-1 text-xs rounded-full font-bold', badge)}>
          {priorityText}
        </span>
      </div>
    </div>
  );
};

export default ImportantTasks;
