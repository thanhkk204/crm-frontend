import type { FC } from 'react';
import { cn } from '@/utils/cn';
import AvatarPlaceholder from './avatar-placeholder';
import ImageCustom from './image-custom';

type AvatarProps = {
  src?: string;
  name?: string;
  placeholderColorSeed?: string;
  color?: string;
  limit?: number;
  className?: string;
};

const Avatar: FC<AvatarProps> = ({
  src,
  name = '',
  placeholderColorSeed,
  color,
  limit = 2,
  className,
}) => {
  return (
    <>
      {src && (
        <ImageCustom
          src={src}
          width={16}
          height={16}
          alt={name || 'avatar'}
          className={cn(className, 'rounded-full')}
        />
      )}
      {!src && (
        <AvatarPlaceholder
          limit={limit}
          color={color}
          placeholderColorSeed={placeholderColorSeed}
          className={cn('uppercase text-[10px]', className)}
          name={name}
          size="xs"
        />
      )}
    </>
  );
};

export default Avatar;
