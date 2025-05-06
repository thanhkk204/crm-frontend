'use client';
import type { IFormDefault } from '@/types/fields';
import type { LabelProps } from '@radix-ui/react-label';
import type { FC, PropsWithChildren } from 'react';
import { useInvalidField } from '@/hooks/client/use-invalid-field';
import { cn } from '@/utils/cn';
import { useTranslations } from 'next-intl';
import { Label } from '../shadcn-ui/label';
import ErrorMessageField from './error-messeage-field';

export type WapperFieldProps = {
  label?: string;
  required?: boolean;
  labelProps?: LabelProps;
  name?: string;
  msgError?: string;
  classWapper?: string;
} & PropsWithChildren & Pick<IFormDefault<any>, 'formik' | 'msgError'>;

const WapperField: FC<WapperFieldProps> = ({
  label,
  required,
  labelProps,
  name,
  children,
  formik,
  msgError,
  classWapper,
}) => {
  const t = useTranslations();
  const { isInvalid, errorMessage } = useInvalidField({
    formik,
    msgError,
    name,
  });

  return (
    <div className={cn('flex flex-col gap-1', classWapper)}>
      {label && (
        <Label {...labelProps} htmlFor={name}>
          {t(label as any)}
          {' '}
          {required && <span className="text-red-500">*</span>}
        </Label>
      )}
      {children}
      {isInvalid && <ErrorMessageField>{errorMessage}</ErrorMessageField>}
    </div>
  );
};

export default WapperField;
