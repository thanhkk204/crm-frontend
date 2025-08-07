import type { Column } from 'react-data-grid';
import type { FieldMetadataItemView, ObjectMetadataItem } from '../graphql';

export type ITableColumnAction<T> = {
  hidden?: boolean;
} & Partial<Column<T, unknown>>;

export type IHiddenColumns<T> = Column<T, unknown> & {
  hidden?: boolean;
};

export type ITableColumnSlice<T> = {
  maxLength?: number;
} & ITableColumnAction<T>;

export type IHandleFunc<T = string> = (value: T) => void;

export type IConfigTableDefault<T = string> = {
  handleDelete?: IHandleFunc;
  handleForm?: IHandleFunc<T>;
};

export type ITableColumnFields = {
  fields?: FieldMetadataItemView[];
  objectMetadataItem?: ObjectMetadataItem;
};
