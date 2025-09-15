'use client';
import type { ComponentProps } from 'react';
import type { FieldWapperOmit, IFormDefault } from '@/types/fields';
import { get } from 'lodash-es';
import { useMemo } from 'react';
import { cn } from '@/utils/cn';
import WapperField from '../wapper-field';

export type RadioOption = {
  value: boolean;
  label: string;
};

export type RadioFieldProps = {
  options: RadioOption[];
} & IFormDefault<any>
& FieldWapperOmit
& ComponentProps<'input'>;

const RadioField = ({
  label,
  labelProps,
  msgError,
  formik,
  name,
  value,
  options,
  className,
  classWapper,
}: RadioFieldProps) => {
  const newValue = useMemo(
    () => (formik && name ? get(formik?.values, name) : value),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [formik?.values, name, value],
  );

  return (
    <WapperField
      label={label}
      labelProps={labelProps}
      name={name}
      formik={formik}
      msgError={msgError}
      classWapper={classWapper}
    >
      <div className={cn('flex gap-4', className)}>
        {options.map((opt, index) => (
          <label
            key={index}
            htmlFor={`${name}-${opt.value}`}
            className="flex items-center space-x-2 cursor-pointer"
          >
            <input
              type="radio"
              id={`${name}-${opt.value}`}
              name={name}
              value={String(opt.value)} // HTML chỉ chấp nhận string
              checked={newValue === opt.value}
              onChange={(e) => {
                let val: any = e.target.value;
                if (val === 'true') {
                  val = true;
                } else if (val === 'false') {
                  val = false;
                }
                formik?.setFieldValue?.(name!, val);
              }}
            />
            <span>{opt.label}</span>
          </label>
        ))}
      </div>
    </WapperField>
  );
};

RadioField.displayName = 'RadioField';

export { RadioField };
