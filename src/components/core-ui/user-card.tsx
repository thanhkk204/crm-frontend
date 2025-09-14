import type { FC, ReactNode } from 'react';
import type { IconWapperProps } from '../design/icon-wapper';
import type { TitleWithDescriptionProps } from '../design/title-with-description';
import { cn } from '@/utils/cn';
import { getInitials } from '@/utils/functions';
import IconWapper from '../design/icon-wapper';
import TitleWithDescription from '../design/title-with-description';

type UserCardProps = {
  classNameWrapper?: string;
  hiddenInitials?: boolean;
  limit?: number;
  classNameIcon?: string;
  textIcon?: ReactNode;
} & TitleWithDescriptionProps
& Pick<IconWapperProps, 'rounded' | 'color'>;

const UserCard: FC<UserCardProps> = ({
  classNameWrapper,
  classNameTitle,
  title,
  hiddenInitials,
  limit = 3,
  rounded = 'full',
  color = 'gray',
  classNameIcon,
  textIcon,
  ...props
}) => {
  const newName = !textIcon
    ? !hiddenInitials
        ? getInitials(title ?? '', limit)
        : ''
    : textIcon;

  return (
    <div className={cn('flex items-center gap-3', classNameWrapper)}>
      {newName && (
        <IconWapper
          rounded={rounded}
          color={color}
          className={cn(
            'size-10 text-sm font-bold flex items-center justify-center',
            classNameIcon,
          )}
        >
          {newName}
        </IconWapper>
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
