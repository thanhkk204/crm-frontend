import type { ImageProps } from 'next/image';
import type { FC } from 'react';
import { imagePath } from '@/configs/image-path';
import Image from 'next/image';

type LogoProps = Omit<ImageProps, 'src' | 'alt'>;

const Logo: FC<LogoProps> = ({ ...props }) => {
  return (
    <Image
      src={imagePath.logo}
      alt="Logo"
      priority
      quality={100}
      width={180}
      height={50}
      {...props}
    />
  );
};

export default Logo;
