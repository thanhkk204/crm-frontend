'use client';
import type { FC } from 'react';

type RecentActivityCardProps = {
  type: string;
  orderId: string;
  time: string;
  baseColor: 'blue' | 'green' | 'yellow';
};

const colorMap = {
  blue: {
    bgColor: 'bg-blue-50',
    dotColor: 'text-blue-500',
    textColor: 'text-blue-800',
  },
  green: {
    bgColor: 'bg-green-50',
    dotColor: 'text-green-500',
    textColor: 'text-green-800',
  },
  yellow: {
    bgColor: 'bg-yellow-50',
    dotColor: 'text-yellow-500',
    textColor: 'text-yellow-800',
  },
};

const RecentActivityCard: FC<RecentActivityCardProps> = ({ type, orderId, time, baseColor }) => {
  const { bgColor, dotColor, textColor } = colorMap[baseColor];

  return (
    <div className={`p-4 rounded-lg shadow-sm ${bgColor}`}>
      <div className="flex items-center gap-2">
        <span className={`text-lg ${dotColor}`}>•</span>
        <div className={`text-sm ${textColor} flex flex-col text-sm`}>
          <span className="font-semibold">{type}</span>
          <span className="text-xs">
            {orderId}
            {' '}
            -
            {' '}
            {time}
          </span>
        </div>
      </div>
    </div>
  );
};

export default RecentActivityCard;
