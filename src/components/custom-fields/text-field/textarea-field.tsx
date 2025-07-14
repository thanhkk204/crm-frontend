'use client';
import type { FieldWapperOmit, IFormDefault } from '@/types/fields';
import type { ComponentProps } from 'react';
import { Textarea } from '@/components/shadcn-ui/textarea';
import { cn } from '@/utils/cn';
import { get } from 'lodash-es';
import { useMemo } from 'react';
import WapperField from '../wapper-field';

export type TextAreaFieldProps = { } & ComponentProps<'textarea'> & IFormDefault<any> & FieldWapperOmit;

const TextAreaField = (
  { ref, label, required, labelProps, msgError, formik, name, value, className, classWapper, ...props }: TextAreaFieldProps & { ref?: React.RefObject<HTMLTextAreaElement | null> },
) => {
  const values = useMemo(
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
      <Textarea
        id={name}
        name={name}
        autoComplete="off"
        value={values}
        onChange={formik?.handleChange?.(name)}
        onBlur={formik?.handleBlur}
        ref={ref}
        className={cn(className, 'shadow-sm')}
        {...props}
      />
    </WapperField>
  );
};

TextAreaField.displayName = 'TextAreaField';

export default TextAreaField;
