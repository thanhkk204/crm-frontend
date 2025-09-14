/* eslint-disable jsx-a11y/click-events-have-key-events */
/* eslint-disable jsx-a11y/no-static-element-interactions */
'use client';
import type { FC, ReactNode } from 'react';
import { BsGraphDownArrow, BsGraphUpArrow } from 'react-icons/bs';
import { cn } from '@/utils/cn';
import CardIcon from './card-icon';

type StatCardProps = {
  title: string;
  value: string;
  percentage?: number;
  previousValue?: string;
  icon: ReactNode;
  baseColor: 'blue' | 'green' | 'red' | 'purple' | 'gray' | 'yellow'; // New prop
  isHighlighted?: boolean;
  onClick?: () => void;
};

const colorMap = {
  blue: {
    bgGradient: 'from-blue-50 to-blue-100',
    textColor: 'text-blue-700',
    iconColor: 'text-blue-600',
    borderColor: 'border-blue-200',
  },
  green: {
    bgGradient: 'from-green-50 to-green-100',
    textColor: 'text-green-700',
    iconColor: 'text-green-600',
    borderColor: 'border-green-200',
  },
  red: {
    bgGradient: 'from-red-50 to-red-100',
    textColor: 'text-red-700',
    iconColor: 'text-red-600',
    borderColor: 'border-red-200',
  },
  purple: {
    bgGradient: 'from-purple-50 to-purple-100',
    textColor: 'text-purple-700',
    iconColor: 'text-purple-600',
    borderColor: 'border-purple-200',
  },
  gray: {
    bgGradient: 'from-gray-50 to-gray-100',
    textColor: 'text-gray-700',
    iconColor: 'text-gray-600',
    borderColor: 'border-gray-200',
  },
  yellow: {
    bgGradient: 'from-yellow-50 to-yellow-100',
    textColor: 'text-yellow-700',
    iconColor: 'text-yellow-600',
    borderColor: 'border-yellow-200',
  },
};

const StatCard: FC<StatCardProps> = ({
  title,
  value,
  percentage,
  previousValue,
  icon,
  baseColor,
  isHighlighted,
  onClick,
}) => {
  const { bgGradient, textColor, iconColor, borderColor } = colorMap[baseColor];
  const percentageColor
    = percentage && percentage > 0 ? 'text-green-500' : 'text-red-500';
  const percentageSign = percentage && percentage > 0 ? '+' : '';
  const ArrowIcon
    = percentage && percentage > 0 ? BsGraphUpArrow : BsGraphDownArrow;

  return (
    <div
      className={cn(
        `p-4 rounded-lg shadow-sm flex-1 transition-all duration-200 cursor-pointer hover:shadow-md bg-gradient-to-br`,
        bgGradient,
        isHighlighted
          ? 'border-2 border-blue-500 shadow-lg'
          : `border ${borderColor} hover:border-blue-300`,
      )}
      onClick={onClick}
    >
      <div className="flex justify-between items-start">
        <div>
          <p className={`${textColor}`}>{title}</p>
          <p className={cn(`text-2xl font-bold`, textColor)}>{value}</p>
        </div>
        <CardIcon icon={icon} color={iconColor} />
      </div>
      {typeof percentage === 'number' && (
        <div className="flex items-center mt-4 text-sm">
          <span
            className={cn(
              `font-semibold flex items-center gap-1`,
              percentageColor,
            )}
          >
            <ArrowIcon size={14} />
            {percentageSign}
            {percentage}
            %
          </span>
          <span className="text-gray-500 ml-2">vs tháng trước</span>
        </div>
      )}
      {typeof previousValue === 'number' && (
        <p className="text-gray-400 text-xs mt-1">
          Tháng trước:
          {' '}
          {previousValue}
        </p>
      )}
    </div>
  );
};

export default StatCard;
