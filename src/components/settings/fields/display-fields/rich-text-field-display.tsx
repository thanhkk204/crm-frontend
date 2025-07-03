import { useFieldObjectSettingProvider } from '@/contexts/field-object-setting-provider';
import { getFirstNonEmptyLineOfRichText } from '@/utils/fields/get-first-non-empty-line-of-rich-text';

export const RichTextFieldDisplay = () => {
  const { fieldDefinition: { defaultValue } } = useFieldObjectSettingProvider();

  return (
    <div>
      <span>{getFirstNonEmptyLineOfRichText(defaultValue)}</span>
    </div>
  );
};
