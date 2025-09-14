'use client';
import type { PropsWithChildren } from 'react';
import type { InputFieldProps } from './input-field';
import { cn } from '@/utils/cn';
import { InputField } from './input-field';

type InputGroupProps = {
  isStartContent?: boolean;
} & PropsWithChildren
& InputFieldProps;

const InputGroup = ({
  ref,
  classWapper,
  children,
  isStartContent,
  ...props
}: InputGroupProps & { ref?: React.RefObject<HTMLInputElement | null> }) => {
  return (
    <InputField
      ref={ref}
      classWapper={cn('[&>*]:flex [&>*]:items-center [&>*]:gap-2', classWapper)}
      endContent={!isStartContent && children}
      startContent={isStartContent && children}
      {...props}
    />
  );
};

export default InputGroup;
