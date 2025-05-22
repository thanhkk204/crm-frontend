'use client';

// Types import
import type { SignInFormValues } from '@/types/auth/auth';

import { SignInForm } from '@/components/auth/sign-in-form';
import { SocialLoginButtons } from '@/components/auth/social-login';
// Component imports
import { LoginButton } from '@/components/button-actions/button-login';
// Configuration imports

import { useGetLoginTokenFromCredentialsMutation } from '@/generated/graphql';

import { signInValidationScheme } from '@/validations/SignInValidation';
import { useFormik } from 'formik';
import React from 'react';
import { toFormikValidationSchema } from 'zod-formik-adapter';

// Constants
export const INPUT_FIELD_CLASS = 'w-full rounded-lg border border-gray-300 p-3.5 pr-10 text-base outline-none transition-colors focus:border-blue-500 h-auto';

export default function AuthPage() {
  const [signUp] = useGetLoginTokenFromCredentialsMutation();
  // Handle signin form
  const handleSignIn = async (
    { username, password }: SignInFormValues,
  ) => {
    try {
      signUp({
        variables: {
          email: username,
          password,
        },
        onCompleted(data, clientOptions) {
          const token = data?.getLoginTokenFromCredentials?.loginToken?.token;
          console.warn('🚀 ~ onCompleted ~ data:', token);
          console.warn('🚀 ~ onCompleted ~ clientOptions:', clientOptions);
        },
      });
      // Authentication logic would go here
    } catch (error) {
      console.error('Sign in error:', error);
      // Error handling would go here
    } finally {
      // Reset form or any other finalization logic
    }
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
    validateOnBlur: true,
    validateOnChange: false,
  });

  return (

    <>
      <form className="w-full" onSubmit={signInFormik.handleSubmit} noValidate>
        <SignInForm formik={signInFormik} inputFieldClass={INPUT_FIELD_CLASS} />
        <LoginButton
          className="w-full"
          type="submit"
          disabled={!signInFormik.isValid}
        >
          Đăng nhập
        </LoginButton>
        <SocialLoginButtons />
      </form>
    </>
  );
}
