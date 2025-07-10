import type { FC } from 'react';
import type { TitleWithDescriptionProps } from '../design/title-with-description';
import { cn } from '@/utils/cn';
import { getInitials } from '@/utils/functions';
import TitleWithDescription from '../design/title-with-description';

type UserCardProps = {
  classNameWrapper?: string;
  hiddenInitials?: boolean;
} & TitleWithDescriptionProps;

const UserCard: FC<UserCardProps> = ({ classNameWrapper, classNameTitle, title, hiddenInitials, ...props }) => {
  const newName = !hiddenInitials ? getInitials() : '';

  return (
    <div className={cn('flex items-center gap-3', classNameWrapper)}>
      {newName && (
        <span className="relative flex h-10 w-10 shrink-0 overflow-hidden rounded-full">
          <span className="flex h-full w-full items-center justify-center rounded-full bg-muted">{newName}</span>
        </span>
      )}
      <TitleWithDescription
        classNameTitle={cn('text-base font-normal', classNameTitle)}
        classNameHeader={cn('[&>p]:text-xs')}
        title={title}
        {...props}
      />
    </div>
  );
};

export default UserCard;
