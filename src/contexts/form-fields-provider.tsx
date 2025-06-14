import type { FormikProps } from 'formik';
import type { PropsWithChildren } from 'react';
import { createContext, use, useMemo } from 'react';

type FormFieldsProviderProps = {
  formik?: FormikProps<any>;
} & PropsWithChildren;
const FormFieldsContext = createContext({});

const FormFieldsProvider = ({ formik, children }: FormFieldsProviderProps) => {
  const values = useMemo(() => {
    return { formik };
  }, [formik]);

  return (<FormFieldsContext value={values}>{children}</FormFieldsContext>);
};

// eslint-disable-next-line react-refresh/only-export-components
export const useFormFieldsProvider = () => use(FormFieldsContext) as FormFieldsProviderProps;

export default FormFieldsProvider;
