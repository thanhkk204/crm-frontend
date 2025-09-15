import type { FC } from 'react';
import type { IFieldDisplay } from '@/types/fields';
import { MultiSelectDisplay } from '../display/multi-select-display';

export const MultiSelectFieldDisplay: FC<IFieldDisplay> = ({
  fieldDefinition,
}) => {
  const defaultValue = fieldDefinition?.defaultValue;
  const metadata = fieldDefinition?.metadata;

  const selectedOptions = defaultValue
    ? defaultValue?.filter((option: any) => {
        return !!metadata?.options?.find((otp) => {
          return otp?.value === option;
        });
      })
    : [];

  if (!selectedOptions) {
    return null;
  }

  return (
    <MultiSelectDisplay
      values={defaultValue}
      options={metadata?.options ?? []}
    />
  );
};
