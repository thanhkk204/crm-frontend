'use client';
/* eslint-disable react-hooks/exhaustive-deps */
import type { useInputDebouncedPayload } from '@/types/hooks/use-input-debounced';
import type { ChangeEvent, FC } from 'react';
import type { TextAreaFieldProps } from './textarea-field';
import { useInputDebounced } from '@/hooks/client/use-input-debounced';
import { get } from 'lodash-es';
import { useCallback, useMemo } from 'react';
import WapperField from '../wapper-field';
import TextAreaField from './textarea-field';

type TextareaDebouncedFieldProps = { } & Omit<TextAreaFieldProps, 'value'> & useInputDebouncedPayload;

const TextareaDebouncedField: FC<TextareaDebouncedFieldProps> = ({
  value,
  onValueChange,
  formik,
  name,
  label,
  labelProps,
  required,
  msgError,
  ref,
  classWapper,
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
  });

  const handleChangeValue = useCallback(
    (e: ChangeEvent<HTMLTextAreaElement>) => {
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
        <TextAreaField
          onChange={handleChangeValue}
          value={inputValue}
          onBlur={formik?.handleBlur}
          {...props}
        />
      </div>
    </WapperField>
  );
};

export default TextareaDebouncedField;
