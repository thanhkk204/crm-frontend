import type {
  IConfigTableDefault,
  IHandleFunc,
  ITableColumnFields,
} from './default';
import type { Task } from '@/generated/graphql';

export type IColumnTask = {
  handleFormView?: IHandleFunc<string>;
} & IConfigTableDefault<Task | undefined>
& Pick<ITableColumnFields, 'fields' | 'objectMetadataItem'>;
