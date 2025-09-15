import type { FieldMetadataItem, ObjectMetadataItem } from '@/types/graphql';
import type { FormikProps } from 'formik';
import type { PropsWithChildren } from 'react';
import { getFieldDefaultValue } from '@/utils/fields/get-default-value';
import { createContext, use, useMemo } from 'react';

type FormFieldsProviderProps = {
  formik?: FormikProps<any>;
  fieldMetadataItem?: FieldMetadataItem;
  objectMetadataItem?: ObjectMetadataItem;
} & PropsWithChildren;

type FormFieldsProviderValues = FormFieldsProviderProps;

const FormFieldsContext = createContext<FormFieldsProviderValues>({});

const FormFieldsProvider = ({
  formik,
  children,
  fieldMetadataItem,
}: FormFieldsProviderProps) => {
  const newFieldMetadataItem = useMemo(() => {
    return getFieldDefaultValue(fieldMetadataItem, formik?.values);
  }, [fieldMetadataItem, formik?.values]);

  const values = useMemo(() => {
    return { formik, fieldMetadataItem: newFieldMetadataItem };
  }, [formik, newFieldMetadataItem]);

  return <FormFieldsContext value={values}>{children}</FormFieldsContext>;
};

// eslint-disable-next-line react-refresh/only-export-components
export const useFormFieldsProvider = () => use(FormFieldsContext);

export default FormFieldsProvider;
