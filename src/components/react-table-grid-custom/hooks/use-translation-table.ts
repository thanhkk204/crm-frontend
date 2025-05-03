'use client';
import type { TColumnsTable } from '../types';
import { useTranslations } from 'next-intl';
import { useMemo } from 'react';

// hàm này chỉ hỗ trợ dịch cấp một
const useTranslationTable = <T, SR>(
  column: TColumnsTable<T, SR>,
): TColumnsTable<T, SR> => {
  const t = useTranslations();

  const columnTranslation = useMemo(() => {
    return column.map(item => ({ ...item, name: t(`${item?.name}` as any) }));
  }, [t, column]);

  return columnTranslation;
};

export default useTranslationTable;
