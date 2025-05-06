'use client';
import type {
  IUseMediaFallback,
  IUseMediaFallbackReturn,
} from '@/types/hooks';
import { joinPathParent } from '@/utils/join-url';
import { useCallback, useMemo, useState } from 'react';

export const useMediaFallback = ({
  isLocal,
  src,
  fallbackSrc,
}: IUseMediaFallback): IUseMediaFallbackReturn => {
  const [err, setErr] = useState(false);
  const newUrl = useMemo(() => {
    if (err || !src) {
      return fallbackSrc;
    }
    if (isLocal || !(typeof src === 'string')) {
      return src;
    }
    return joinPathParent('api', src);
  }, [src, isLocal, fallbackSrc, err]);

  const handleErrorUrl = useCallback(() => {
    if (!err) {
      setErr(true);
    }
  }, [err]);

  return useMemo(
    () => ({ url: newUrl, handleErrorUrl, err }),
    [newUrl, handleErrorUrl, err],
  );
};
