'use client';
/* eslint-disable react-hooks/exhaustive-deps */
import type { useInputDebouncedPayload } from '@/types/hooks/use-input-debounced';
import type { ChangeEvent, FC } from 'react';
import type { InputFieldProps } from './input-field';
import { useInputDebounced } from '@/hooks/client/use-input-debounced';
import { get } from 'lodash-es';
import { useCallback, useMemo } from 'react';
import WapperField from '../wapper-field';
import { InputField } from './input-field';

type InputDebouncedFieldProps = { } & Omit<InputFieldProps, 'value'> & useInputDebouncedPayload;

const InputDebouncedField: FC<InputDebouncedFieldProps> = ({
  value,
  onValueChange,
  formik,
  name,
  startContent,
  endContent,
  label,
  labelProps,
  required,
  msgError,
  ref,
  classWapper,
  timer,
  notTrim,
  ...props
}) => {
  const newValue = useMemo(
    () => (formik && name ? get(formik?.values, name) : value),
    [formik?.values, name, value],
  );

  const handleValueChange = useCallback(
    (value: string) => {
      if (name) {
        formik?.setFieldValue?.(name, value);
      }
      onValueChange?.(value);
    },
    [onValueChange, formik?.setFieldValue, name],
  );

  const { handleChange, inputValue } = useInputDebounced({
    onValueChange: handleValueChange,
    value: newValue,
    timer,
    notTrim,
  });

  const handleChangeValue = useCallback(
    (e: ChangeEvent<HTMLInputElement>) => {
      handleChange?.(e.target?.value);
    },
    [handleChange],
  );

  return (
    <WapperField
      label={label}
      required={required}
      labelProps={labelProps}
      name={name}
      formik={formik}
      msgError={msgError}
      classWapper={classWapper}
    >
      <div className="relative">
        {startContent}
        <InputField
          onChange={handleChangeValue}
          value={inputValue}
          onBlur={formik?.handleBlur}
          name={name}
          {...props}
        />
        {endContent}
      </div>
    </WapperField>
  );
};

export default InputDebouncedField;
