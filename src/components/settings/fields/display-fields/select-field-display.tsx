import type { FC } from 'react';
import type { IFieldDisplay } from '@/types/fields';
import { isDefined } from '@/utils/isDefined';
import { SelectDisplay } from '../display/select-display';

export const SelectFieldDisplay: FC<IFieldDisplay> = ({ fieldDefinition }) => {
  const selectedOption = fieldDefinition?.metadata?.options?.find(
    option => option.value === fieldDefinition?.defaultValue,
  ) as any;

  if (!isDefined(selectedOption)) {
    return <></>;
  }

  return (
    <SelectDisplay
      color={selectedOption?.color}
      label={selectedOption?.label}
    />
  );
};
