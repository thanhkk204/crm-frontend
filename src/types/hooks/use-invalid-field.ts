import type { FormikValues } from 'formik';
import type { IFormDefault } from '../fields';

export type IUseInvalidField<T extends FormikValues = FormikValues> = {
  name?: string;
} & IFormDefault<T>;

export type IUseInvalidFieldReturn = {
  isInvalid: boolean;
  errorMessage: string;
};
