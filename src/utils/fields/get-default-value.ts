import type { IDefaultFieldItem, IKeyField } from '@/types/fields';
import type { FieldMetadataItem } from '@/types/graphql';
import type { FormikProps } from 'formik';
import { defaultFields } from '@/configs/default-fields';

export const getInitDefaultValue = (fieldMetadataItem?: FieldMetadataItem) => {
  const type = fieldMetadataItem?.type as IKeyField;
  const initDefaultValue = defaultFields?.[type];
  if (!initDefaultValue) {
    return undefined;
  }
  return initDefaultValue;
};

export const getObjectDefaultValue = (
  fieldMetadataItem?: FieldMetadataItem,
  values?: FormikProps<any>['values'],
): object | undefined => {
  const initDefaultValue = getInitDefaultValue(fieldMetadataItem);
  if (initDefaultValue) {
    const fieldsObj = Object?.keys(initDefaultValue).reduce((total, key) => {
      const currentValue = initDefaultValue?.[key as keyof IDefaultFieldItem];
      const newValue = values
        ? values?.[key]
        : (fieldMetadataItem as any)?.[key];
      return { ...total, [key]: newValue ?? currentValue };
    }, {});
    return fieldsObj;
  }
  return undefined;
};

export const getFieldDefaultValue = (
  fieldMetadataItem?: FieldMetadataItem,
  values?: FormikProps<any>['values'],
): FieldMetadataItem | undefined => {
  const fieldsObj = getObjectDefaultValue(fieldMetadataItem, values);
  if (!fieldsObj) {
    return fieldMetadataItem;
  }
  return { ...fieldMetadataItem, ...(fieldsObj as any) };
};
