import type { IconProps } from '@tabler/icons-react';
import type { FC } from 'react';
import type { AvatarType } from '@/types/default';
import { cn } from '@/utils/cn';
import Avatar from './avatar';
import HoverItem from './hover-item';

type AvatarChipProps = {
  name?: string;
  placeholderColorSeed?: string;
  avatarUrl?: string;
  avatarType?: AvatarType;
  LeftIcon?: FC<IconProps>;
  isIconInverted?: boolean;
  className?: string;
  limit?: number;
};

const AvatarChip: FC<AvatarChipProps> = ({
  name,
  placeholderColorSeed,
  avatarUrl,
  avatarType,
  LeftIcon,
  isIconInverted,
  className,
  limit,
}) => {
  const isRounded = avatarType === 'rounded';
  return (
    <HoverItem
      className={cn(
        'bg-[#0000000a] w-fit flex items-center gap-1 px-1 py-[2px] text-333333 text-sm hover:!bg-[#0000000a] rounded-md truncate',
        className,
      )}
    >
      {!isIconInverted && (
        <div
          className={cn(
            'flex items-center justify-center size-4 overflow-hidden flex-shrink-0',
            isRounded ? 'rounded-full' : 'rounded-sm',
          )}
        >
          <Avatar
            src={avatarUrl}
            name={name}
            placeholderColorSeed={placeholderColorSeed}
            limit={limit}
          />

          {LeftIcon && <LeftIcon size={16} />}
        </div>
      )}
      <span className="truncate block">{name}</span>
    </HoverItem>
  );
};

export default AvatarChip;
