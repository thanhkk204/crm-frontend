import type { FC } from 'react';
import { AvatarFallback, AvatarImage, Avatar as AvatarShadcn } from '../shadcn-ui/avatar';

type AvatarProps = {
  src?: string;
};

const Avatar: FC<AvatarProps> = ({ src }) => {
  return (
    <AvatarShadcn className="!size-8">
      <AvatarImage asChild src={src} />
      <AvatarFallback>CN</AvatarFallback>
    </AvatarShadcn>
  );
};

export default Avatar;
