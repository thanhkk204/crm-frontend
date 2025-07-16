import type { WapperControlProps } from '@/components/custom-fields/wapper-control';
import type { WapperFieldProps } from '@/components/custom-fields/wapper-field';
import type { FieldObjectSettingProviderProps } from '@/contexts/field-object-setting-provider';
import type { FormikProps, FormikValues } from 'formik';

export type IFormDefault<Values extends FormikValues = FormikValues> = {
  formik?: FormikProps<Values>;
  msgError?: string;
};
export type FieldWapperOmit = {} & Omit<WapperFieldProps, 'name' | 'children' | 'formik'>;

export type FieldWapperControlOmit = {} & Omit<WapperControlProps, 'name' | 'children' | 'formik'>;

export type IConditionSegment = {
  field: string;
  operator: string;
  value: string;
};

export type IFieldDisplay = {
  fieldDefinition?: Partial<FieldObjectSettingProviderProps['fieldDefinition']>;
};
