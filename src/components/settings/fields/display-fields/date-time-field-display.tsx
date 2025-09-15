import type { FC } from 'react';
import type { IFieldDisplay } from '@/types/fields';
import { DateTimeDisplay } from '../display/date-time-display';

export const DateTimeFieldDisplay: FC<IFieldDisplay> = ({
  fieldDefinition,
}) => {
  const defaultValue = fieldDefinition?.defaultValue;
  const metadata = fieldDefinition?.metadata;
  return (
    <DateTimeDisplay
      value={defaultValue}
      dateFieldSettings={metadata?.settings}
    />
  );
};
