'use client';
import type {
  PartialKeys,
  VirtualItem,
  VirtualizerOptions,
} from '@tanstack/react-virtual';
import type { FC, JSX } from 'react';
import {
  useVirtualizer,
} from '@tanstack/react-virtual';
import { useCallback, useRef } from 'react';
import { useThrottledScroll } from '@/hooks/client/use-throttled-scroll';
import { cn } from '@/lib/utils';

type VirtualizedProps = {
  count: number;
  itemSize?: number;
  heightContainer?: number;
  classNameWapper?: string;
  overscan?: number;
  children: (virtualItem: VirtualItem) => JSX.Element;
  onScroll?: () => void;
  virtualized?: Omit<
    PartialKeys<
      VirtualizerOptions<any, any>,
      'observeElementRect' | 'observeElementOffset' | 'scrollToFn'
    >,
    'count' | 'getScrollElement' | 'estimateSize'
  >;
};

const Virtualized: FC<VirtualizedProps> = ({
  count,
  itemSize = 32,
  heightContainer = 300,
  classNameWapper,
  overscan = 4,
  children,
  onScroll,
  virtualized,
}) => {
  // The scrollable element for your list
  const parentRef = useRef(null);

  const estimateSize = useCallback(() => itemSize, [itemSize]);

  const getScrollElement = useCallback(() => parentRef.current, [parentRef]);

  // The virtualizer
  const rowVirtualizer = useVirtualizer({
    count,
    getScrollElement,
    estimateSize,
    overscan,
    ...virtualized,
  });

  const handleLoadMore = useCallback(() => {
    onScroll?.();
    // Gọi API hoặc xử lý thêm dữ liệu
  }, [onScroll]);

  const handleScroll = useThrottledScroll({
    onScrollAction: handleLoadMore,
    delay: 500, // Chỉ thực hiện mỗi 300ms
  });

  return (
    <div
      ref={parentRef}
      className={cn(
        'overflow-x-hidden overflow-y-auto custom_scroll',
        classNameWapper,
      )}
      style={{
        height: heightContainer,
      }}
      onScroll={handleScroll as any}
    >
      <div
        className="w-full relative"
        style={{
          height: `${rowVirtualizer.getTotalSize()}px`,
        }}
      >
        {rowVirtualizer.getVirtualItems().map(virtualItem => (
          <div
            className="absolute w-full top-0 left-0"
            key={virtualItem.key}
            style={{
              height: virtualItem.size,
              transform: `translateY(${virtualItem.start}px)`,
            }}
          >
            {children(virtualItem)}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Virtualized;
