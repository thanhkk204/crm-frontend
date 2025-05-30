import type { RecordGqlOperationGqlRecordFields } from './record-gql-operation-gql-record-fields';
import type { RecordGqlOperationVariables } from './record-gql-operation-variables';

export type RecordGqlOperationSignature = {
  objectNameSingular: string;
  variables: RecordGqlOperationVariables;
  fields?: RecordGqlOperationGqlRecordFields;
};
