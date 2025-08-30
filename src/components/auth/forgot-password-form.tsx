'use client';

import type { ForgotPasswordFormValues } from '@/types/auth/auth';
import { INPUT_FIELD_CLASS } from '@/components/auth/auth';
import { LoginButton } from '@/components/button-actions/button-login';
import { InputField } from '@/components/custom-fields/text-field/input-field';
import LinkLanguage from '@/components/ui/link-language';
import { routerPath } from '@/configs/router-path';
import { useFormik } from 'formik';
import React from 'react';

export const ForgotPasswordForm = () => {
  const handleForgotPassword = async (values: ForgotPasswordFormValues) => {
    try {
      console.warn('Forgot password values:', values);
      // Password recovery logic would go here
    } catch (error) {
      console.error('Forgot password error:', error);
      // Error handling would go here
    }
  };

  const forgotPasswordFormik = useFormik<ForgotPasswordFormValues>({
    initialValues: {
      username: '',
    },
    // Add appropriate validation schema here
    onSubmit: handleForgotPassword,
    validateOnBlur: true,
    validateOnChange: false,
  });

  const getActiveFormik = () => {
    return forgotPasswordFormik;
  };
  const activeFormik = getActiveFormik();

  return (
    <>
      <form className="w-full" onSubmit={activeFormik.handleSubmit} noValidate>
        <InputField
          formik={forgotPasswordFormik}
          label="Tên đăng nhập"
          placeholder="Nhập tên đăng nhập"
          name="username"
          autoComplete="username"
          className={INPUT_FIELD_CLASS}
          classWapper="mb-6"
        />
        <LoginButton
          className="w-full"
          type="submit"
          disabled={!activeFormik.isValid}
        >
          Gửi yêu cầu
        </LoginButton>
        <div className="mt-4 text-center mb-3">
          <span className="text-gray-600">Nhớ mật khẩu? </span>
          <LinkLanguage
            href={routerPath.signIn}
            className="text-blue-500 hover:underline"
          >
            Đăng nhập
          </LinkLanguage>
        </div>
      </form>
    </>
  );
};
