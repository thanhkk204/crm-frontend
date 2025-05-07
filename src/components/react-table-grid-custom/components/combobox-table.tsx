'use client';
import type { IGetValueSelect, IOptionSelect } from '@/types/fields';
import type { FC } from 'react';
import { SelectField } from '@/components/custom-fields/select-field';
import { useCallback, useMemo } from 'react';

type ComboboxTableProps = {
  options: number[];
  value?: number;
  onChangeSelected?: (limit: number) => void;
};

const ComboboxTable: FC<ComboboxTableProps> = ({
  options,
  value,
  onChangeSelected,
}) => {
  const newOptions = useMemo(() => {
    return options?.map(
      (limit): IOptionSelect => ({
        label: limit?.toString(),
        value: limit,
      }),
    );
  }, [options]);

  const onChangeValue = useCallback(
    (page: IGetValueSelect<false>['values']) => {
      onChangeSelected?.(page as number);
    },
    [onChangeSelected],
  );

  return (
    <SelectField
      name="table_combobox"
      options={newOptions}
      selected={value}
      onChangeSelected={onChangeValue}
      hiddenInput
      classNameContent="!min-w-[30px] !w-[80px]"
      hiddenClearable
    />
  );
};

export default ComboboxTable;
