'use client';

import type { ForgotPasswordFormValues } from '@/types/auth/auth';
import type { FormikProps } from 'formik';
import { InputField } from '@/components/custom-fields/text-field/input-field';
import LinkLanguage from '@/components/ui/link-language';
import { routerPath } from '@/configs/router-path';
import React from 'react';

type ForgotPasswordFormProps = {
  formik: FormikProps<ForgotPasswordFormValues>;
  inputFieldClass: string;
};

export const ForgotPasswordForm: React.FC<ForgotPasswordFormProps> = ({ formik, inputFieldClass }) => (
  <>
    <InputField
      formik={formik}
      label="Tên đăng nhập"
      placeholder="Nhập tên đăng nhập"
      name="username"
      autoComplete="username"
      className={inputFieldClass}
      classWapper="mb-6"
    />
    <div className="mt-4 text-center mb-3">
      <span className="text-gray-600">Nhớ mật khẩu? </span>
      <LinkLanguage href={routerPath.signIn} className="text-blue-500 hover:underline">
        Đăng nhập
      </LinkLanguage>
    </div>
  </>
);
