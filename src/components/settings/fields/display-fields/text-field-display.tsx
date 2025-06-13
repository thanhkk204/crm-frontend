'use client';
import { useFieldObjectSettingProvider } from '@/contexts/field-object-setting-provider';
import { isFieldText } from '@/utils/fields/guards/is-field-text';
import TextDisplay from '../display/text-display';

const TextFieldDisplay = () => {
  const { fieldDefinition } = useFieldObjectSettingProvider();

  const displayedMaxRowsFromSettings = isFieldText(fieldDefinition)
    ? (fieldDefinition as any)?.metadata?.settings?.displayedMaxRows
    : undefined;

  const displayMaxRowCalculated = displayedMaxRowsFromSettings;
  const content = fieldDefinition?.defaultValue ?? '';

  return (<TextDisplay text={content} displayedMaxRows={displayMaxRowCalculated} />);
};

export default TextFieldDisplay;
