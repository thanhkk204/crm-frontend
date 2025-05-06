/* eslint-disable react-hooks/exhaustive-deps */
'use client';
import type { CheckboxProps } from '@/components/shadcn-ui/checkbox';
import type { FieldWapperControlOmit, IFormDefault } from '@/types/fields';
import type { FC } from 'react';
import { Checkbox } from '@/components/shadcn-ui/checkbox';
import {
  checkboxValueSelected,
  renderDefaultValue,
} from '@/utils/clients/control-form-selected';
import { get } from 'lodash-es';
import { useCallback, useMemo } from 'react';
import WapperControl from '../wapper-control';

export type CheckboxFieldProps = {
  value?: number | string | boolean;
} & IFormDefault<any> & Omit<CheckboxProps, 'value'> & FieldWapperControlOmit;

const CheckboxField: FC<CheckboxFieldProps> = ({
  formik,
  msgError,
  name,
  label,
  labelProps,
  position = 'right',
  classNameRoot,
  classNameWapper,
  value,
  ...props
}) => {
  const newValue = useMemo(
    () => (formik && name ? get(formik?.values, name) : undefined),
    [formik?.values, name],
  );
  const isArray = Array.isArray(newValue);
  const isChecked = useMemo(
    () => (isArray ? newValue?.includes(value) : newValue === value),
    [newValue, isArray, value],
  );

  const setFieldValue = useCallback(
    (value: any) => {
      if (name) {
        formik?.setFieldValue?.(name, value);
      }
    },
    [name, formik?.setFieldValue],
  );

  const handleChange = useCallback(() => {
    const nextValue = isArray
      ? checkboxValueSelected(newValue, value)
      : renderDefaultValue(newValue, value);
    setFieldValue(nextValue);
  }, [value, setFieldValue, isArray, newValue]);

  return (
    <WapperControl
      classNameRoot={classNameRoot}
      classNameWapper={classNameWapper}
      formik={formik}
      name={name}
      label={label}
      labelProps={labelProps}
      msgError={msgError}
      position={position}
    >
      <Checkbox
        id={name}
        name={name}
        checked={isChecked}
        onClick={handleChange}
        {...props}
      />
    </WapperControl>
  );
};

export default CheckboxField;
