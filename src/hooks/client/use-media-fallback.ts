'use client';
import type { IUseMediaFallback, IUseMediaFallbackReturn } from '@/types/hooks';
import { useCallback, useMemo, useState } from 'react';
import { joinImageApi } from '@/utils/functions';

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
    if (
      isLocal
      || !(typeof src === 'string')
      || src?.startsWith('http')
      || src?.startsWith('https')
    ) {
      return src;
    }
    return joinImageApi(src);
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
