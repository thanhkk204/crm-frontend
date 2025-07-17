import type { ObjectRecord } from '../graphql';
import type { RecordChipData } from './record-chip-data';

export type ChipGeneratorPerObjectNameSingularPerFieldName = Record<
  string,
  Record<string, (record: ObjectRecord) => RecordChipData>
>;

export type IdentifierChipGeneratorPerObject = Partial<
  Record<string, (record: ObjectRecord) => RecordChipData>
>;
