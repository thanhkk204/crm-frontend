import type { FC } from 'react';
import type { IFieldDisplay } from '@/types/fields';
import { BooleanDisplay } from '../display/boolean-display';

export const BooleanFieldDisplay: FC<IFieldDisplay> = ({ fieldDefinition }) => {
  return <BooleanDisplay value={fieldDefinition?.defaultValue} />;
};
