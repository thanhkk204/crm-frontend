'use client';
import type { IFieldDisplay } from '@/types/fields';
import type { FC } from 'react';
import { isFieldText } from '@/utils/fields/guards/is-field-text';
import TextDisplay from '../display/text-display';

const TextFieldDisplay: FC<IFieldDisplay> = ({ fieldDefinition }) => {
  const displayedMaxRowsFromSettings = isFieldText({
    type: fieldDefinition?.type as any,
  })
    ? (fieldDefinition as any)?.metadata?.settings?.displayedMaxRows
    : undefined;

  const displayMaxRowCalculated = displayedMaxRowsFromSettings;
  const content = fieldDefinition?.defaultValue ?? '';

  return (
    <TextDisplay text={content} displayedMaxRows={displayMaxRowCalculated} />
  );
};

export default TextFieldDisplay;
