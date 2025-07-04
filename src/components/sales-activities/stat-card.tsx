'use client';
import type { FC, ReactNode } from 'react';
import { BsGraphDownArrow, BsGraphUpArrow } from 'react-icons/bs';
import CardIcon from './card-icon';

type StatCardProps = {
  title: string;
  value: string;
  percentage: number;
  previousValue: string;
  icon: ReactNode;
  color: string; // Add color prop
  isHighlighted?: boolean;
};

const StatCard: FC<StatCardProps> = ({ title, value, percentage, previousValue, icon, color, isHighlighted }) => {
  const percentageColor = percentage > 0 ? 'text-green-500' : 'text-red-500';
  const percentageSign = percentage > 0 ? '+' : '';
  const ArrowIcon = percentage > 0 ? BsGraphUpArrow : BsGraphDownArrow;

  return (
    <div
      className={`p-4 bg-white rounded-lg shadow-sm flex-1 border hover:border-blue-500 transition-colors ${
        isHighlighted ? 'border-blue-500' : 'border-gray-200'
      }`}
    >
      <div className="flex justify-between items-start">
        <div>
          <p className="text-gray-500">{title}</p>
          <p className="text-2xl font-bold">{value}</p>
        </div>
        <CardIcon icon={icon} color={color} />
      </div>
      <div className="flex items-center mt-4 text-sm">
        <span className={`${percentageColor} font-semibold flex items-center gap-1`}>
          <ArrowIcon size={14} />
          {percentageSign}
          {percentage}
          %
        </span>
        <span className="text-gray-500 ml-2">vs tháng trước</span>
      </div>
      <p className="text-gray-400 text-xs mt-1">
        Tháng trước:
        {previousValue}
      </p>
    </div>
  );
};

export default StatCard;
