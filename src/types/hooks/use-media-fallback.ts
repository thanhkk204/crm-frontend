import type { ImageProps } from 'next/image';

export type IUseMediaFallback = {
  fallbackSrc: string;
  src?: ImageProps['src'];
  isLocal?: boolean;
};

export type IUseMediaFallbackReturn = {
  handleErrorUrl: () => void;
  url: ImageProps['src'];
  err: boolean;
};
