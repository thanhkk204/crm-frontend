import type { ColorStyleType } from '@/types/color-style';
import type { FC } from 'react';
import { getColorStyle } from '@/helpers/color-style';
import { cn } from '@/utils/cn';
import { hexToRgba } from '@/utils/color';

function isHexColor(color?: string): boolean {
  return !!color && color.startsWith('#') && (color.length === 7 || color.length === 4);
}

function getContrastTextColor(bgColor: string) {
  // Simple luminance check for white/black text
  if (!bgColor.startsWith('#')) {
    return '#fff';
  }
  let c = bgColor.substring(1);
  if (c.length === 3) {
    c = c.split('').map(x => x + x).join('');
  }
  const r = Number.parseInt(c.substring(0, 2), 16);
  const g = Number.parseInt(c.substring(2, 4), 16);
  const b = Number.parseInt(c.substring(4, 6), 16);
  // Perceived luminance
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance > 0.6 ? '#222' : '#fff';
}

type ImportantTasksProps = {
  title?: string;
  deadline?: string;
  priorityText?: string;
  color?: ColorStyleType | string;
  hiddenBold?: boolean;
};

const ImportantTasks: FC<ImportantTasksProps> = ({ title, deadline, priorityText, color, hiddenBold }) => {
  const isHex = isHexColor(color);
  const { bg, subtext, text, border, dot, badge } = isHex ? {} : getColorStyle(color as ColorStyleType);
  return (
    <div
      className={cn('p-3 rounded-r-lg', isHex ? '' : bg, !hiddenBold && !isHex && border, !hiddenBold && !isHex && 'border-l-4')}
      style={{
        backgroundColor: hexToRgba(color as string, 0.1),
        borderLeftColor: color,
        borderLeftWidth: 2,
      }}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div
            className={cn('w-2 h-2 rounded-full', isHex ? '' : dot)}
            style={isHex ? { backgroundColor: color } : undefined}
          />
          <div>
            <p
              className={cn('text-sm font-bold', isHex ? '' : text)}
            >
              {title}
            </p>
            <p
              className={cn('text-xs', isHex ? '' : subtext)}
            >
              Deadline:
              {' '}
              {deadline}
            </p>
          </div>
        </div>
        <span
          className={cn('px-2 py-1 text-xs rounded-full font-bold whitespace-nowrap text-center', isHex ? '' : badge)}
          style={isHex ? { backgroundColor: color, color: getContrastTextColor(color as string) } : undefined}
        >
          {priorityText}
        </span>
      </div>
    </div>
  );
};

export default ImportantTasks;
