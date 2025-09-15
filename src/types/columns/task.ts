import type { Task } from '@/generated/graphql';
import type {
  IConfigTableDefault,
  IHandleFunc,
  ITableColumnFields,
} from './default';

export type IColumnTask = {
  handleFormView?: IHandleFunc<string>;
} & IConfigTableDefault<Task | undefined>
& Pick<ITableColumnFields, 'fields' | 'objectMetadataItem'>;
