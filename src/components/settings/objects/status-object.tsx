import type { FC, PropsWithChildren } from 'react';
import { Badge } from '@/components/shadcn-ui/badge';

type StatusObjectProps = {
  isActive?: boolean;
  isCustom?: boolean;
} & PropsWithChildren;

const StatusObject: FC<StatusObjectProps> = ({ isActive, isCustom }) => {
  return (
    <Badge className="shadow-none" variant={isCustom ? 'lightSkin' : isActive ? 'navyBlue' : undefined}>
      {
        isCustom ? 'Custom' : isActive && 'Standard'
      }
    </Badge>
  );
};

export default StatusObject;
