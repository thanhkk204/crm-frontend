import type { FC, ReactNode } from 'react';
import { cn } from '@/utils/cn';
import { Avatar, AvatarFallback, AvatarImage } from '../shadcn-ui/avatar';

export type UserProps = {
  src: string;
  name: string;
  desc?: string;
  classWapper?: string;
  content?: ReactNode;
};

const User: FC<UserProps> = ({
  src,
  name = 'MKT Mail',
  desc,
  classWapper,
  content,
}) => {
  return (
    <div className={cn('cursor-pointer flex items-center gap-2', classWapper)}>
      <Avatar className="!size-8">
        {src ? <AvatarImage src={src} /> : null}
        <AvatarFallback>CN</AvatarFallback>
      </Avatar>

      <div className="inline-flex flex-col items-start truncate">
        <h4 className="text-sm font-semibold leading-4 truncate">{name}</h4>
        {desc && (
          <span className="text-xs text-muted-foreground truncate">{desc}</span>
        )}
        {content}
      </div>
    </div>
  );
};

export default User;
