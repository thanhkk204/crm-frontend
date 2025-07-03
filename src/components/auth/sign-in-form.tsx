'use client';

import type { SignInFormValues } from '@/types/auth/auth';
import type { FormikProps } from 'formik';
import CheckboxField from '@/components/custom-fields/control-field/checkbox-field';
import { InputField } from '@/components/custom-fields/text-field/input-field';
import InputPasswordField from '@/components/custom-fields/text-field/input-password-field';
import LinkLanguage from '@/components/ui/link-language';
import { routerPath } from '@/configs/router-path';
import React from 'react';

type SignInFormProps = {
  formik: FormikProps<SignInFormValues>;
  inputFieldClass: string;
};

export const SignInForm: React.FC<SignInFormProps> = ({ formik, inputFieldClass }) => (
  <>
    <InputField
      formik={formik}
      label="Tên đăng nhập"
      placeholder="Nhập tên đăng nhập"
      name="username"
      autoComplete="username"
      className={inputFieldClass}
      classWapper="mb-4"
      tabIndex={0}
    />
    <InputPasswordField
      formik={formik}
      name="password"
      placeholder="Nhập mật khẩu"
      label="Mật khẩu"
      autoComplete="current-password"
      className={inputFieldClass}
    />
    <div className="flex items-center justify-between w-full my-6">
      <CheckboxField
        name="savePassword"
        label="Nhớ mật khẩu"
        formik={formik}
      />
      <LinkLanguage href={routerPath.forgotPassword} className="text-sm text-black hover:text-blue-500 transition-colors">
        Quên mật khẩu?
      </LinkLanguage>
    </div>
    {/* <div className="mt-4 text-center">
      <span className="text-gray-600">Chưa có tài khoản? </span>
      <LinkLanguage href="/signup" className="text-blue-500 hover:underline">
        Đăng ký ngay
      </LinkLanguage>
    </div> */}
  </>
);
