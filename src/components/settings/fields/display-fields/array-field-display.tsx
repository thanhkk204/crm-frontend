import type { IFieldDisplay } from '@/types/fields';
import type { FC } from 'react';
import { ArrayDisplay } from '../display/array-display';

export const ArrayFieldDisplay: FC<IFieldDisplay> = ({ fieldDefinition }) => {
  const defaultValue = fieldDefinition?.defaultValue;

  if (!Array.isArray(defaultValue)) {
    return <></>;
  }

  return <ArrayDisplay value={defaultValue} />;
};
