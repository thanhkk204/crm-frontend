import type { DragEndEvent } from '@dnd-kit/core';
import { debounce, throttle } from 'lodash-es';
import { useCallback, useMemo, useRef } from 'react';

export type UseOptimizedKanbanOptions = {
  throttleMs?: number;
  debounceMs?: number;
  maxUpdatesPerSecond?: number;
};

export const useOptimizedKanban = (options: UseOptimizedKanbanOptions = {}) => {
  const {
    throttleMs = 16, // ~60fps
    debounceMs = 100,
    maxUpdatesPerSecond = 60,
  } = options;

  const dragStateRef = useRef({
    isDragging: false,
    lastUpdate: 0,
    updateCount: 0,
    lastSecond: 0,
  });

  // Rate limiting để tránh quá nhiều updates
  const shouldAllowUpdate = useCallback(() => {
    const now = Date.now();
    const currentSecond = Math.floor(now / 1000);

    if (currentSecond !== dragStateRef.current.lastSecond) {
      dragStateRef.current.updateCount = 0;
      dragStateRef.current.lastSecond = currentSecond;
    }

    if (dragStateRef.current.updateCount >= maxUpdatesPerSecond) {
      return false;
    }

    if (now - dragStateRef.current.lastUpdate < throttleMs) {
      return false;
    }

    dragStateRef.current.updateCount++;
    dragStateRef.current.lastUpdate = now;
    return true;
  }, [throttleMs, maxUpdatesPerSecond]);

  // Optimized drag over handler với rate limiting
  const createOptimizedDragOver = useCallback(
    (originalHandler: (event: DragEndEvent) => void) => {
      return throttle((event: DragEndEvent) => {
        if (!shouldAllowUpdate()) {
          return;
        }
        originalHandler(event);
      }, throttleMs);
    },
    [shouldAllowUpdate, throttleMs],
  );

  // Debounced drag end để tránh multiple API calls
  const createDebouncedDragEnd = useCallback(
    (originalHandler: (event: DragEndEvent) => void) => {
      return debounce((event: DragEndEvent) => {
        dragStateRef.current.isDragging = false;
        originalHandler(event);
      }, debounceMs);
    },
    [debounceMs],
  );

  // Optimized drag start
  const createOptimizedDragStart = useCallback(
    (originalHandler: (event: any) => void) => {
      return (event: any) => {
        dragStateRef.current.isDragging = true;
        originalHandler(event);
      };
    },
    [],
  );

  // Memoized container data để tránh re-computation
  const useMemoizedContainerData = useCallback(<T>(data: T, deps: any[]) => {
    // eslint-disable-next-line react-hooks/rules-of-hooks, react-hooks/exhaustive-deps
    return useMemo(() => data, deps);
  }, []);

  return {
    dragStateRef,
    createOptimizedDragOver,
    createDebouncedDragEnd,
    createOptimizedDragStart,
    useMemoizedContainerData,
    shouldAllowUpdate,
  };
};

// Performance monitoring hook
export const useKanbanPerformance = () => {
  const metricsRef = useRef({
    dragStartTime: 0,
    dragEndTime: 0,
    updateCount: 0,
    averageUpdateTime: 0,
  });

  const startDragMeasurement = useCallback(() => {
    metricsRef.current.dragStartTime = performance.now();
  }, []);

  const endDragMeasurement = useCallback(() => {
    metricsRef.current.dragEndTime = performance.now();
    const duration
      = metricsRef.current.dragEndTime - metricsRef.current.dragStartTime;

    metricsRef.current.updateCount++;
    metricsRef.current.averageUpdateTime
      = (metricsRef.current.averageUpdateTime
        * (metricsRef.current.updateCount - 1)
        + duration)
      / metricsRef.current.updateCount;

    // Log performance warnings
    if (duration > 100) {
      console.warn(`Slow drag operation: ${duration.toFixed(2)}ms`);
    }
  }, []);

  const getMetrics = useCallback(() => {
    return { ...metricsRef.current };
  }, []);

  return {
    startDragMeasurement,
    endDragMeasurement,
    getMetrics,
  };
};

// Memory optimization utilities
export const useMemoryOptimization = () => {
  const cleanupRef = useRef<(() => void)[]>([]);

  const addCleanup = useCallback((cleanup: () => void) => {
    cleanupRef.current.push(cleanup);
  }, []);

  const runCleanup = useCallback(() => {
    cleanupRef.current.forEach(cleanup => cleanup());
    cleanupRef.current = [];
  }, []);

  // Cleanup on unmount
  const registerCleanup = useCallback(() => {
    return () => runCleanup();
  }, [runCleanup]);

  return {
    addCleanup,
    runCleanup,
    registerCleanup,
  };
};

// Separate hook for virtualization to avoid anti-patterns
export const useVirtualizedItems = (
  items: any[],
  containerHeight: number = 600,
  itemHeight: number = 80,
) => {
  return useMemo(() => {
    const visibleCount = Math.ceil(containerHeight / itemHeight) + 2; // buffer
    return {
      visibleItems: items.slice(0, visibleCount),
      totalHeight: items.length * itemHeight,
      shouldVirtualize: items.length > visibleCount,
    };
  }, [items, containerHeight, itemHeight]);
};
