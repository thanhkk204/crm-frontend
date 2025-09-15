'use client';
import type { ImageProps } from 'next/image';
import type { FC } from 'react';
import { imagePath } from '@/configs/image-path';
import { useMediaFallback } from '@/hooks/client/use-media-fallback';
import Image from 'next/image';

export type ImageCustomProps = {
  isLocal?: boolean;
  fallbackSrc?: string;
} & Omit<ImageProps, 'src'>
& Partial<Pick<ImageProps, 'src'>>;

const ImageCustom: FC<ImageCustomProps> = ({
  alt,
  src,
  isLocal,
  fallbackSrc = imagePath.logo,
  ...props
}) => {
  const { url, handleErrorUrl } = useMediaFallback({
    fallbackSrc,
    isLocal,
    src,
  });
  return <Image alt={alt} src={url} onError={handleErrorUrl} {...props} />;
};

export default ImageCustom;
