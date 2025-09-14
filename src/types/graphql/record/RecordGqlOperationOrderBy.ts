export type OrderBy
  = | 'AscNullsLast'
    | 'DescNullsLast'
    | 'AscNullsFirst'
    | 'DescNullsFirst';

export type RecordGqlOperationOrderBy = Array<{
  [fieldName: string]: OrderBy | { [subFieldName: string]: OrderBy };
}>;
