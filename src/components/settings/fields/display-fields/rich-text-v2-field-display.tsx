import type { IFieldDisplay } from '@/types/fields';
import type { PartialBlock } from '@blocknote/core';
import type { FC } from 'react';
import { getFirstNonEmptyLineOfRichText } from '@/utils/fields/get-first-non-empty-line-of-rich-text';
import { parseJson } from '@/utils/parse-json';

export const RichTextV2FieldDisplay: FC<IFieldDisplay> = ({
  fieldDefinition,
}) => {
  const defaultValue = fieldDefinition?.defaultValue;
  const blocks = parseJson<PartialBlock[]>(defaultValue?.blocknote);

  return (
    <div>
      <span>{getFirstNonEmptyLineOfRichText(blocks)}</span>
    </div>
  );
};
