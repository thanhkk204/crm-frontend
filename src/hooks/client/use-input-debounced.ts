/* eslint-disable react-hooks-extra/no-direct-set-state-in-use-effect */
'use client';
import type { useInputDebouncedPayload } from '@/types/hooks';
import { debounce } from 'lodash-es';
import { useCallback, useEffect, useMemo, useState } from 'react';

export const useInputDebounced = ({
  onValueChange,
  value,
}: useInputDebouncedPayload) => {
  const [inputValue, setInputValue] = useState<string>('');
  // Tạo hàm debounce bằng useMemo để không bị re-create khi render
  const debouncedChange = useMemo(
    () =>
      onValueChange
        ? debounce((value: string) => {
            onValueChange(value?.trim());
          }, 500)
        : null,
    [onValueChange],
  );

  const handleChange = useCallback(
    (value: string) => {
      setInputValue(value);
      debouncedChange?.(value); // Cập nhật giá trị debounce
    },
    [debouncedChange],
  );

  useEffect(() => {
    return () => {
      debouncedChange?.cancel();
    };
  }, [debouncedChange]);

  useEffect(() => {
    setInputValue(value ?? '');
  }, [value]);

  return {
    inputValue,
    handleChange,
  };
};
