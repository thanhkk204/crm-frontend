import type { FC } from 'react';
import type { IFieldDisplay } from '@/types/fields';
import TextDisplay from '../display/text-display';

export const UuidFieldDisplay: FC<IFieldDisplay> = ({ fieldDefinition }) => {
  return <TextDisplay text={fieldDefinition?.defaultValue} />;
};
