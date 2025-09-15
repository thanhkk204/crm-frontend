import type { IFieldDisplay } from '@/types/fields';
import { useMemo } from 'react';
import AvatarChip from '@/components/ui/avatar-chip';
import { useRelationToOneFieldDisplay } from '@/hooks/fields/use-relation-to-one-field-display';

export const RelationFromManyFieldDisplay = ({
  fieldDefinition,
}: IFieldDisplay) => {
  const { fieldValue, generateRecordChipData } = useRelationToOneFieldDisplay({
    fieldDefinition,
  });

  const recordChipData = useMemo(() => {
    return generateRecordChipData(fieldValue);
  }, [fieldValue, generateRecordChipData]);

  return (
    <AvatarChip
      avatarType={recordChipData?.avatarType}
      avatarUrl={recordChipData?.avatarUrl}
      name={recordChipData?.name}
      placeholderColorSeed={recordChipData?.recordId}
    />
  );
};
