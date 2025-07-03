export type BaseObjectRecord = {
  id: string;
  __typename: string;
};

export type ObjectRecord = Record<string, any> & BaseObjectRecord;
