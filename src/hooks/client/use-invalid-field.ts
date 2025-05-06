'use client';
import type {
  IUseInvalidField,
  IUseInvalidFieldReturn,
} from '@/types/hooks';
import type { FormikValues } from 'formik';
import { get } from 'lodash-es';
import { useLocale, useTranslations } from 'next-intl';
import { useMemo } from 'react';

export const useInvalidField = <T extends FormikValues = FormikValues>({
  formik,
  msgError,
  name,
}: IUseInvalidField<T>) => {
  const t = useTranslations();
  const locale = useLocale();
  const invalid = useMemo((): IUseInvalidFieldReturn => {
    if (msgError) {
      return {
        errorMessage: msgError,
        isInvalid: !!msgError,
      };
    }

    const isTouched = get(formik?.touched, name ?? '');
    const error = get(formik?.errors, name ?? '');

    return {
      errorMessage: t(`${error}` as any) as string,
      isInvalid: !!error && !!isTouched,
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [msgError, formik?.touched, name, formik?.errors, locale]);

  return invalid;
};
