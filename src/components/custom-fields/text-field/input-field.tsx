'use client';
import type { FieldWapperOmit, IFormDefault } from '@/types/fields';
import type { ComponentProps, ReactNode } from 'react';
import { Input } from '@/components/shadcn-ui/input';
import { cn } from '@/utils/cn';
import { get } from 'lodash-es';
import { useMemo } from 'react';
import WapperField from '../wapper-field';

export type InputFieldProps = {
  startContent?: ReactNode;
  endContent?: ReactNode;
} & IFormDefault<any> &
ComponentProps<'input'> &
FieldWapperOmit;

const InputField = ({
  ref,
  label,
  required,
  labelProps,
  msgError,
  formik,
  name,
  value,
  startContent,
  endContent,
  className,
  classWapper,
  ...props
}: InputFieldProps & { ref?: React.RefObject<HTMLInputElement | null> }) => {
  const newValue = useMemo(
    () => (formik && name ? get(formik?.values, name) : value),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [formik?.values, name, value],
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
        <Input
          id={name}
          name={name}
          value={props.type === 'number' ? (newValue ?? '') : (newValue ?? '')}
          onChange={formik?.handleChange?.(name)}
          onBlur={formik?.handleBlur}
          {...props}
          className={cn(className)}
          ref={ref}
        />
        {endContent}
      </div>
    </WapperField>
  );
};

InputField.displayName = 'InputField';

export { InputField };
