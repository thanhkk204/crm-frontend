import type { FC } from 'react';
import type { IFieldDisplay } from '@/types/fields';
import { getFirstNonEmptyLineOfRichText } from '@/utils/fields/get-first-non-empty-line-of-rich-text';

export const RichTextFieldDisplay: FC<IFieldDisplay> = ({
  fieldDefinition,
}) => {
  return (
    <div>
      <span>
        {getFirstNonEmptyLineOfRichText(fieldDefinition?.defaultValue)}
      </span>
    </div>
  );
};
