/* eslint-disable react-hooks/exhaustive-deps */
'use client';
import type { FieldWapperControlOmit, IFormDefault } from '@/types/fields';
import type { FC } from 'react';
import type { SwitchProps } from '../../shadcn-ui/switch';
import { get } from 'lodash-es';
import { useCallback, useMemo } from 'react';
import { Switch } from '../../shadcn-ui/switch';
import WapperControl from '../wapper-control';

export type SwitchFieldProps = {
  value?: number | string | boolean;
} & IFormDefault<any> & Omit<SwitchProps, 'value'> & FieldWapperControlOmit;

const SwitchField: FC<SwitchFieldProps> = ({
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
  const isBoolean = typeof value === 'undefined';

  const isChecked = useMemo(
    () => (isBoolean ? newValue : newValue === value),
    [newValue, value, isBoolean],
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
    const nextValue = isBoolean ? !newValue : value;
    setFieldValue(nextValue);
  }, [value, setFieldValue, isBoolean, newValue]);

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
      <Switch
        id={name}
        name={name}
        checked={isChecked}
        onCheckedChange={handleChange}
        {...props}
      />
    </WapperControl>
  );
};

export default SwitchField;
