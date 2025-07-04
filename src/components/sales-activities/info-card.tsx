import type { FC, ReactNode } from 'react';

type InfoCardProps = {
  title: string;
  titleClassName?: string;
  bgColor?: string;
  borderColor?: string;
  children: ReactNode;
};

const InfoCard: FC<InfoCardProps> = ({
  title,
  titleClassName,
  bgColor = 'bg-white',
  borderColor = 'border-gray-200',
  children,
}) => {
  return (
    <div className={`p-4 rounded-lg border ${bgColor} ${borderColor}`}>
      <h3 className={`font-bold mb-2 ${titleClassName}`}>{title}</h3>
      <ul>{children}</ul>
    </div>
  );
};

export default InfoCard;
