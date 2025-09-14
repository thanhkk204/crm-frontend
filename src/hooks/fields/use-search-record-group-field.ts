import type { IUseSearchRecordGroupFieldPayload } from '@/types/hooks';
import { useMemo } from 'react';
import { FieldMetadataType } from '@/generated/graphql';

export const useSearchRecordGroupField = ({
  input,
  fields = [],
}: IUseSearchRecordGroupFieldPayload) => {
  const filteredRecordGroupFieldMetadataItems = useMemo(() => {
    const searchInputLowerCase = input?.toLocaleLowerCase() ?? '';

    return fields.filter(
      field =>
        field.type === FieldMetadataType.SELECT
        && field.label.toLocaleLowerCase().includes(searchInputLowerCase),
    );
  }, [fields, input]);

  return {
    input,
    filteredRecordGroupFieldMetadataItems,
  };
};
