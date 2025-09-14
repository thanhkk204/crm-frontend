'use client';
import type { FC, ReactNode } from 'react';
import { TrendingDown, TrendingUp } from 'lucide-react';
import { cn } from '@/utils/cn';
import { Badge } from '../shadcn-ui/badge';

type TrendingBoxProps = {
  isUp?: boolean;
  title?: string;
  value?: ReactNode;
  isReset?: boolean;
  isBgNumber?: boolean;
};

const TrendingBox: FC<TrendingBoxProps> = ({
  isUp,
  title,
  value,
  isReset,
  isBgNumber,
}) => {
  const isOther = isReset || isBgNumber;
  return (
    <div className="flex items-center gap-1">
      {title && <span className="text-sm">{title}</span>}
      <Badge
        className={cn({
          'text-destructive': !isUp && isOther,
          'text-green-500': isUp && isOther,
          'bg-white hover:bg-white text-black': isBgNumber,
        })}
        variant={isReset ? 'outline' : isUp ? 'success' : 'destructive'}
        isReset={isReset}
      >
        {!isUp && <TrendingDown size={18} className="mr-1" />}
        {isUp && <TrendingUp size={18} className="mr-1" />}
        {value}
      </Badge>
    </div>
  );
};

export default TrendingBox;
