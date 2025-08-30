/* eslint-disable react/no-unstable-default-props */
/* eslint-disable react-hooks-extra/no-direct-set-state-in-use-effect */
'use client';

import type { CheckboxProps } from '@/components/shadcn-ui/checkbox';
import type { FieldWapperControlOmit, IFormDefault } from '@/types/fields';
import { Checkbox } from '@/components/shadcn-ui/checkbox';
import { useCallback, useEffect, useState } from 'react';
import WapperControl from '../wapper-control';

export type CheckboxOption = {
  value: string;
  label: string;
};

export type CheckboxGroupFieldProps = {
  options: CheckboxOption[];
  values?: string[];
  onChangeValues?: (values: string[]) => void;
  direction?: 'horizontal' | 'vertical';
} & IFormDefault<any> &
Omit<CheckboxProps, 'value'> &
FieldWapperControlOmit;

const CheckboxGroupField = ({
  options,
  values = [],
  onChangeValues,
  formik,
  name,
  label,
  labelProps,
  direction = 'vertical',
  classNameRoot,
  classNameWapper,
  ...props
}: CheckboxGroupFieldProps) => {
  const [selectedValues, setSelectedValues] = useState<string[]>(values);

  // Sync with external values if provided
  useEffect(() => {
    if (values && JSON.stringify(values) !== JSON.stringify(selectedValues)) {
      setSelectedValues(values);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [JSON.stringify(values)]);

  // If formik is provided, get values from formik
  useEffect(() => {
    if (formik && name) {
      const formikValues = formik.values[name] || [];
      if (JSON.stringify(formikValues) !== JSON.stringify(selectedValues)) {
        setSelectedValues(formikValues);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [formik?.values, name]);

  const handleCheckboxChange = useCallback(
    (value: string, checked: boolean) => {
      setSelectedValues((prev) => {
        const newValues = checked
          ? [...prev, value]
          : prev.filter(v => v !== value);

        // Update formik if provided
        if (formik && name) {
          formik.setFieldValue(name, newValues);
        }

        // Call the callback if provided
        onChangeValues?.(newValues);

        return newValues;
      });
    },
    [formik, name, onChangeValues],
  );

  return (
    <WapperControl
      classNameRoot={classNameRoot}
      classNameWapper={classNameWapper}
      formik={formik}
      name={name}
      label={label}
      labelProps={labelProps}
    >
      {' '}
      <div
        className={`flex gap-4 ${direction === 'vertical' ? 'flex-col' : 'flex-row flex-wrap'}`}
      >
        {options.map(option => (
          <div
            key={option.value}
            className="flex items-center gap-2 min-w-[120px]"
          >
            <Checkbox
              id={`${name}-${option.value}`}
              checked={selectedValues.includes(option.value)}
              onClick={() =>
                handleCheckboxChange(
                  option.value,
                  !selectedValues.includes(option.value),
                )}
              className="rounded-md h-4 w-4"
              {...props}
            />
            <label
              htmlFor={`${name}-${option.value}`}
              className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
            >
              {option.label}
            </label>
          </div>
        ))}
      </div>
    </WapperControl>
  );
};

export default CheckboxGroupField;
