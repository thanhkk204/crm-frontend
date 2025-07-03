import type { PartialBlock } from '@blocknote/core';
import { useFieldObjectSettingProvider } from '@/contexts/field-object-setting-provider';
import { getFirstNonEmptyLineOfRichText } from '@/utils/fields/get-first-non-empty-line-of-rich-text';
import { parseJson } from '@/utils/parse-json';

export const RichTextV2FieldDisplay = () => {
  const { fieldDefinition: { defaultValue } } = useFieldObjectSettingProvider();

  const blocks = parseJson<PartialBlock[]>(defaultValue?.blocknote);

  return (
    <div>
      <span>{getFirstNonEmptyLineOfRichText(blocks)}</span>
    </div>
  );
};
