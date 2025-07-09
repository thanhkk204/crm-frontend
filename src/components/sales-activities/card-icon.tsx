'use client';

import type { FC, ReactNode } from 'react';
import { cn } from '@/utils/cn';

type CardIconProps = {
  icon: ReactNode;
  className?: string;
  color?: string;
};

const colors = [
  'bg-blue-100 text-blue-600',
  'bg-green-100 text-green-600',
  'bg-yellow-100 text-yellow-600',
  'bg-purple-100 text-purple-600',
  'bg-pink-100 text-pink-600',
  'bg-indigo-100 text-indigo-600',
];

const CardIcon: FC<CardIconProps> = ({ icon, className, color }) => {
  const selectedColor = color || colors[0]; // Fallback to the first color if none is provided

  return (
    <div className={cn('p-2 rounded-lg', selectedColor, className)}>
      {icon}
    </div>
  );
};

export default CardIcon;
