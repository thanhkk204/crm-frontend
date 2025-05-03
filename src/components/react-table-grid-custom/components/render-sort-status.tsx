import type { JSX } from 'react';
import type { RenderSortStatusProps } from 'react-data-grid';
import { cn } from '@/utils/cn';
import { ArrowIcon } from './icons';

const RenderSortStatus = ({
  sortDirection,
  priority,
}: RenderSortStatusProps): JSX.Element => {
  return (
    <>
      {sortDirection !== undefined && (
        <ArrowIcon
          className={cn(
            sortDirection === 'DESC' && '-rotate-180',
            'transition-transform',
          )}
          size={20}
        />
      )}
      <span>{priority}</span>
    </>
  );
};

export default RenderSortStatus;
