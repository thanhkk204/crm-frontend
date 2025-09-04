import type { FC, ReactNode } from 'react';
import { cn } from '@/utils/cn';

type InfoCardProps = {
  title: string;
  titleClassName?: string;
  bgColor?: string;
  borderColor?: string;
  children: ReactNode;
  classNameContent?: string;
};

const InfoCard: FC<InfoCardProps> = ({
  title,
  titleClassName,
  bgColor = 'bg-white',
  borderColor = 'border-gray-200',
  children,
  classNameContent,
}) => {
  return (
    <div className={cn(`p-4 rounded-lg border`, bgColor, borderColor)}>
      <h3 className={cn(`font-bold mb-2`, titleClassName)}>{title}</h3>
      <ul className={classNameContent}>{children}</ul>
    </div>
  );
};

export default InfoCard;
