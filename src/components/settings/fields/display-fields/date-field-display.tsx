import type { FC } from 'react';
import type { IFieldDisplay } from '@/types/fields';
import { DateDisplay } from '../display/date-display';

export const DateFieldDisplay: FC<IFieldDisplay> = ({ fieldDefinition }) => {
  const defaultValue = fieldDefinition?.defaultValue;
  const metadata = fieldDefinition?.metadata;
  return (
    <DateDisplay value={defaultValue} dateFieldSettings={metadata?.settings} />
  );
};
