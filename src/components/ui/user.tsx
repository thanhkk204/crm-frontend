import type { FC, ReactNode } from 'react';
import { cn } from '@/utils/cn';
import { getInitials } from '@/utils/functions';
import { useMemo } from 'react';
import { Avatar, AvatarFallback, AvatarImage } from '../shadcn-ui/avatar';

export type UserProps = {
  src: string;
  name: string;
  desc?: string;
  classWapper?: string;
  content?: ReactNode;
  classNameAvatar?: string;
};

const User: FC<UserProps> = ({
  src,
  name = 'MKT Mail',
  desc,
  classWapper,
  content,
  classNameAvatar,
}) => {
  const fallBackName = useMemo(() => getInitials(name, 2), [name]);
  return (
    <div className={cn('cursor-pointer flex items-center gap-2', classWapper)}>
      <Avatar className={cn('!size-11 flex-shrink-0', classNameAvatar)}>
        <AvatarImage src={src} />
        <AvatarFallback className="text-xl">{fallBackName}</AvatarFallback>
      </Avatar>

      <div className="inline-flex flex-col items-start truncate gap-1">
        <h4 className="text-base font-semibold leading-4 truncate">{name}</h4>
        {desc && (
          <span className="text-sm text-muted-foreground truncate">{desc}</span>
        )}
        {content}
      </div>
    </div>
  );
};

export default User;
