import React from 'react';
import Chip from './Chip';

type ChipGroupProps = {
  items: Array<{
    label: string;
    isPrimary?: boolean;
    type?: 'link';
    href?: string;
  }>;
};

const ChipGroup: React.FC<ChipGroupProps> = ({ items }) => {
  return (
    <div className="flex overflow-x-auto gap-1 whitespace-nowrap [&::-webkit-scrollbar]:h-[2px] [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-gray-200/50 [&::-webkit-scrollbar-track]:bg-transparent">
      {items.map((item, index) => {
        const key = `${item?.label}-${index}`;
        const chipContent = (
          <Chip
            key={key}
            label={item.label}
            className={
              item.isPrimary
                ? 'bg-blue-100 text-blue-800'
                : 'bg-gray-100 text-gray-800'
            }
          />
        );

        if (item.type === 'link' && item.href) {
          return (
            <a
              key={key}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="no-underline hover:opacity-80 transition-opacity"
            >
              {chipContent}
            </a>
          );
        }

        return chipContent;
      })}
    </div>
  );
};

export default ChipGroup;
