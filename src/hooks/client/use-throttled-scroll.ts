'use client';
import throttle from 'lodash/throttle';
import { useCallback, useEffect } from 'react';

type UseThrottledScrollProps = {
  onScrollAction: () => void; // Hàm thực thi khi cuộn
  delay?: number; // Độ trễ giữa các lần gọi (ms)
};

export const useThrottledScroll = ({
  onScrollAction,
  delay = 200,
}: UseThrottledScrollProps) => {
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const handleScroll = useCallback(
    throttle((e: Event) => {
      const elem = e?.target as HTMLElement;
      if (elem) {
        const { scrollTop, scrollHeight, clientHeight } = elem;
        const maxScroll = (scrollHeight - 1) * 0.9;
        const isScroller = scrollTop + clientHeight >= maxScroll;
        if (!isScroller) {
          return;
        }
        onScrollAction();
      }
    }, delay),
    [onScrollAction, delay],
  );

  useEffect(() => {
    return () => {
      handleScroll.cancel(); // Dọn dẹp throttling
    };
  }, [handleScroll]);

  return handleScroll;
};
