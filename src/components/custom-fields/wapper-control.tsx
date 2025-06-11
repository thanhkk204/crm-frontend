'use client';
import type { FC } from 'react';
import type { WapperFieldProps } from './wapper-field';
import { useInvalidField } from '@/hooks/client/use-invalid-field';
import { cn } from '@/utils/cn';
import { useTranslations } from 'next-intl';
import { Label } from '../shadcn-ui/label';
import ErrorMessageField from './error-messeage-field';

export type WapperControlProps = {
  classNameRoot?: string;
  classNameWapper?: string;
  position?: 'left' | 'right';
} & Omit<WapperFieldProps, 'required'>;

const WapperControl: FC<WapperControlProps> = ({
  classNameRoot,
  classNameWapper,
  children,
  formik,
  label,
  labelProps,
  msgError,
  name,
  position,
}) => {
  const t = useTranslations();
  const isPositionRight = position === 'right';
  const { isInvalid, errorMessage } = useInvalidField({
    formik,
    msgError,
    name,
  });

  return (
    <div className={cn('flex flex-col gap-1', classNameRoot)}>
      <div
        className={cn(
          'flex items-center gap-2',
          {
            '[&>label]:order-2': isPositionRight,
            '[&>:not(label)]:order-1': isPositionRight,
          },
          classNameWapper,
        )}
      >
        {label && (
          <Label
            htmlFor={name}
            {...labelProps}
            className={cn(name && 'cursor-pointer', labelProps?.className)}
          >
            {t(`${label}` as any)}
          </Label>
        )}
        {children}
      </div>
      {isInvalid && <ErrorMessageField>{errorMessage}</ErrorMessageField>}
    </div>
  );
};

export default WapperControl;
