import type { IFieldDisplay } from '@/types/fields';
import type { FC } from 'react';
import { BooleanDisplay } from '../display/boolean-display';

export const BooleanFieldDisplay: FC<IFieldDisplay> = ({ fieldDefinition }) => {
  return <BooleanDisplay value={fieldDefinition?.defaultValue} />;
};
