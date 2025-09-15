import type { OperationVariables } from '@apollo/client';
import type { IHandleFilter } from '@/types/hooks/use-scroll-table';

const isValueArray = (operation: string) => {
  return ['in']?.includes(operation);
};

const isValueSearch = (operation: string) => {
  return ['like', 'ilike']?.includes(operation);
};

export const builderFilter = <TVariables extends OperationVariables = OperationVariables>({
  key,
  operation,
  value,
}: IHandleFilter<NonNullable<TVariables['filter']>>) => {
  if (value === undefined || value === null || (!value && typeof value === 'string') || (value && Array.isArray(value) && value?.length <= 0)) {
    return {};
  }
  let values = value;
  const newOperation = operation as string;
  if (isValueArray(newOperation)) {
    values = Array.isArray(value) ? value : [value];
  } else if (isValueSearch(newOperation)) {
    values = `%${value}%`;
  }

  return {
    [key as unknown as string]: {
      [newOperation]: values,
    },
  };
};
