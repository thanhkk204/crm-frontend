/* eslint-disable jsx-a11y/click-events-have-key-events */
/* eslint-disable jsx-a11y/no-static-element-interactions */
'use client';
import type { FC, ReactNode } from 'react';
import { cn } from '@/utils/cn';
import CardIcon from './card-icon';

type PipelineStageCardProps = {
  title: string;
  count: number;
  previousCount: number;
  percentage: number;
  icon: ReactNode;
  color: string;
  onClickAction?: () => void;
  className?: string;
};

const PipelineStageCard: FC<PipelineStageCardProps> = ({
  title,
  count,
  previousCount,
  percentage,
  icon,
  color,
  onClickAction,
  className,
}) => {
  const percentageColor = percentage > 0 ? 'text-green-500' : 'text-red-500';
  const percentageSign = percentage > 0 ? '+' : '';

  return (
    <div
      className={cn(`p-3 rounded-lg flex-1`, color, className)}
      onClick={onClickAction}
    >
      <div className="flex justify-between items-center mb-1">
        <p className="text-sm font-medium">{title}</p>
        <CardIcon icon={icon} className="bg-white/50" />
      </div>
      <p className="text-2xl font-bold">{count}</p>
      <div className="flex justify-between items-center text-xs mt-1">
        <span>
          T.trước:
          {' '}
          {previousCount}
        </span>
        <span className={percentageColor}>
          {percentageSign}
          {percentage}
          %
        </span>
      </div>
    </div>
  );
};

export default PipelineStageCard;
