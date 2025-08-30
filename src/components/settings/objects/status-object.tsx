import type { FC, PropsWithChildren } from 'react';
import { Badge } from '@/components/shadcn-ui/badge';

type StatusObjectProps = {
  isActive?: boolean;
  isCustom?: boolean;
} & PropsWithChildren;

const StatusObject: FC<StatusObjectProps> = ({ isCustom }) => {
  return (
    <Badge
      className="shadow-none"
      variant={isCustom ? 'lightSkin' : 'navyBlue'}
    >
      {isCustom ? 'Custom' : 'Standard'}
    </Badge>
  );
};

export default StatusObject;
