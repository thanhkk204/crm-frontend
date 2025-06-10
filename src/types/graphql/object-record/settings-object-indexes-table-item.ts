import type { IndexType } from '@/generated/graphql';

export type SettingsObjectIndexesTableItem = {
  name: string;
  indexType: IndexType;
  isUnique: boolean;
  indexWhereClause?: string | null;
  indexFields: string;
};
