'use client';

// Types import
import type { SignInFormValues } from '@/types/auth/auth';

import { SignInForm } from '@/components/auth/sign-in-form';
import { SocialLoginButtons } from '@/components/auth/social-login';
// Component imports
import { LoginButton } from '@/components/button-actions/button-login';
// Configuration imports

import { useGetAuthTokensFromLoginTokenMutation, useGetLoginTokenFromCredentialsMutation } from '@/generated/graphql';

import { useAuth } from '@/providers/auth-provider';
import { signInValidationScheme } from '@/validations/SignInValidation';
import { useFormik } from 'formik';
import { useRouter } from 'next/navigation';
import React from 'react';
import { toFormikValidationSchema } from 'zod-formik-adapter';

// Constants
export const INPUT_FIELD_CLASS = 'w-full rounded-lg border border-gray-300 p-3.5 pr-10 text-base outline-none transition-colors focus:border-blue-500 h-auto';

export default function AuthPage() {
  const [getLoginToken] = useGetLoginTokenFromCredentialsMutation();
  const [getAuthTokens] = useGetAuthTokensFromLoginTokenMutation();
  const { login } = useAuth();
  const router = useRouter();

  // Handle signin form
  const handleSignIn = async (
    { username, password }: SignInFormValues,
  ) => {
    try {
      const loginTokenResult = await getLoginToken({
        variables: {
          email: username,
          password,
        },
      });

      const loginToken = loginTokenResult.data?.getLoginTokenFromCredentials?.loginToken?.token;

      if (!loginToken) {
        throw new Error('Failed to get login token');
      }

      const authTokensResult = await getAuthTokens({
        variables: {
          loginToken,
        },
      });

      const accessToken = authTokensResult.data?.getAuthTokensFromLoginToken?.tokens?.accessToken?.token;
      const refreshToken = authTokensResult.data?.getAuthTokensFromLoginToken?.tokens?.refreshToken?.token;

      if (!accessToken || !refreshToken) {
        throw new Error('Failed to get auth tokens');
      }

      // Store tokens using auth provider
      login(accessToken, refreshToken);

      // Redirect to home page
      router.push('/');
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
