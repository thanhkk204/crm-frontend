'use client';
import type { IFieldDisplay } from '@/types/fields';
import { isFieldValueEmpty } from '@/utils/record/is-field-value-empty';

// eslint-disable-next-line react-hooks-extra/no-unnecessary-use-prefix
export const useIsFieldEmpty = ({ fieldDefinition }: IFieldDisplay) => {
  const fieldValue = fieldDefinition?.defaultValue;

  return isFieldValueEmpty({
    fieldDefinition: { type: fieldDefinition?.type as any },
    fieldValue,
  });
};
