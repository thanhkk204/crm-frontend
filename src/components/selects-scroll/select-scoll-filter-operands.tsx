'use client';
import type { SelectScrollStatusDefaultProps } from './select-scroll-base-option';
import type { IOptionSelect } from '@/types/fields';
import { useMemo } from 'react';
import { getOperandLabel } from '@/utils/multiple-objects/get-operand-label';
import { SelectField } from '../custom-fields/select-field';

const SelectScrollFilterOperands = <T extends boolean>({
  options,
  ...props
}: SelectScrollStatusDefaultProps<T>) => {
  const newOptions = useMemo(
    () =>
      (options ?? [])?.map((filterOperand): IOptionSelect => {
        return {
          label: getOperandLabel(filterOperand as any),
          value: filterOperand,
        };
      }),
    [options],
  );

  return (
    <SelectField
      hiddenInput
      hiddenClearable
      options={newOptions}
      buttonProps={{
        className: 'border-0 shadow-none h-7',
      }}
      {...props}
    />
  );
};

export default SelectScrollFilterOperands;
