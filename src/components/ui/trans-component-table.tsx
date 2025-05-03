'use client';
import type { FC, HTMLAttributes } from 'react';
import { useTranslations } from 'next-intl';

type TransComponentTableProps = {
  keyTran: string;
} & HTMLAttributes<HTMLDivElement>;

const TransComponentTable: FC<TransComponentTableProps> = ({
  keyTran,
  ...props
}) => {
  const t = useTranslations();
  return <div {...props}>{keyTran ? t(keyTran as any) : '-'}</div>;
};

export default TransComponentTable;
