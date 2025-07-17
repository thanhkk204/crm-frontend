import type { RecordChipData } from '@/types/fields/record-chip-data';
import type { ObjectRecord } from '@/types/graphql';
import { isFieldFullNameValue } from './guards/is-field-fullname-value';

type GenerateDefaultRecordChipDataArgs = {
  record: ObjectRecord;
  objectNameSingular: string;
};
export const generateDefaultRecordChipData = ({
  objectNameSingular,
  record,
}: GenerateDefaultRecordChipDataArgs): RecordChipData => {
  const name = isFieldFullNameValue(record.name)
    ? `${record.name.firstName} ${record.name.lastName}`
    : (record.name ?? '');

  return {
    avatarType: 'rounded',
    avatarUrl: name,
    isLabelIdentifier: false,
    name,
    objectNameSingular,
    recordId: record?.id || '',
  };
};
