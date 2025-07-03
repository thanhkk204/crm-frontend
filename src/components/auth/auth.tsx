'use client';
import type { SignInFormValues } from '@/types/auth/auth';
import { SignInForm } from '@/components/auth/sign-in-form';
import { SocialLoginButtons } from '@/components/auth/social-login';
import { LoginButton } from '@/components/button-actions/button-login';

import { useLogin } from '@/services/client/auth/use-login';
import { signInValidationScheme } from '@/validations/SignInValidation';
import { useFormik } from 'formik';
import React from 'react';
import { toFormikValidationSchema } from 'zod-formik-adapter';

// Constants
export const INPUT_FIELD_CLASS = 'w-full rounded-lg border border-gray-300 p-2.5 pr-10 text-base outline-none transition-colors focus:border-blue-500 h-auto';

export default function AuthPage() {
  const { login, loading } = useLogin();

  // Handle signin form
  const handleSignIn = (
    { username, password }: SignInFormValues,
  ) => {
    login({ email: username, password, origin: 'http://apple.localhost:3001' });
  };

  // Handle forgot password form

  // Use the specific formik hook based on auth type
  const signInFormik = useFormik<SignInFormValues>({
    initialValues: {
      username: '',
      password: '',
      savePassword: false,
    },
    validationSchema: toFormikValidationSchema(signInValidationScheme),
    onSubmit: handleSignIn,
  });

  return (

    <>
      <form className="w-full" onSubmit={signInFormik.handleSubmit} noValidate>
        <SignInForm formik={signInFormik} inputFieldClass={INPUT_FIELD_CLASS} />
        <LoginButton
          className="w-full"
          type="submit"
          disabled={loading}
        >
          Đăng nhập
        </LoginButton>
        <SocialLoginButtons />
      </form>
    </>
  );
}
