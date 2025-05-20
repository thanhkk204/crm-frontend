'use client';

// Types import
import type { AuthPageProps, ForgotPasswordFormValues, SignInFormValues } from '@/types/auth/auth';
import { DecorativeElements } from '@/components/auth/decorative-elements';

import { ForgotPasswordForm } from '@/components/auth/forgot-password-form';
import { SignInForm } from '@/components/auth/sign-in-form';
import { SocialLoginButtons } from '@/components/auth/social-login';
// Component imports
import { LoginButton } from '@/components/button-actions/button-login';
import Logo from '@/components/ui/logo';
import { WhiteWave } from '@/components/whitewave/whitewave';
// Configuration imports
import { imagePath } from '@/configs/image-path';

import { useGetLoginTokenFromCredentialsMutation } from '@/generated/graphql';
import { signInValidationScheme } from '@/validations/SignInValidation';

import { useFormik } from 'formik';
import React, { useState } from 'react';
import { toFormikValidationSchema } from 'zod-formik-adapter';

// Constants
const INPUT_FIELD_CLASS = 'w-full rounded-lg border border-gray-300 p-3.5 pr-10 text-base outline-none transition-colors focus:border-blue-500 h-auto';

export default function AuthPage({ type = 'signin' }: AuthPageProps) {
  const [signUp] = useGetLoginTokenFromCredentialsMutation();
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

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
      setIsSubmitting(true);
      // Authentication logic would go here
    } catch (error) {
      console.error('Sign in error:', error);
      // Error handling would go here
    } finally {
      setIsSubmitting(false);
    }
  };

  // Handle forgot password form
  const handleForgotPassword = async (
    // values: ForgotPasswordFormValues
  ) => {
    try {
      setIsSubmitting(true);
      // Password recovery logic would go here
    } catch (error) {
      console.error('Forgot password error:', error);
      // Error handling would go here
    } finally {
      setIsSubmitting(false);
    }
  };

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

  const forgotPasswordFormik = useFormik<ForgotPasswordFormValues>({
    initialValues: {
      username: '',
    },
    // Add appropriate validation schema here
    onSubmit: handleForgotPassword,
    validateOnBlur: true,
    validateOnChange: false,
  });

  // Render helper function for form content
  const renderFormContent = (): React.ReactNode => {
    switch (type) {
      case 'signin':
        return <SignInForm formik={signInFormik} inputFieldClass={INPUT_FIELD_CLASS} />;
      case 'forgot-password':
        return <ForgotPasswordForm formik={forgotPasswordFormik} inputFieldClass={INPUT_FIELD_CLASS} />;
      // Add cases for signup and reset-password when you implement those components
      default:
        return null;
    }
  };

  // Get the active formik instance based on auth type
  const getActiveFormik = () => {
    switch (type) {
      case 'signin': return signInFormik;
      case 'forgot-password': return forgotPasswordFormik;
      default: return signInFormik;
    }
  };

  const getButtonText = (): string => {
    if (isSubmitting) {
      return 'Đang xử lý...';
    }

    switch (type) {
      case 'signin': return 'Đăng nhập';
      case 'signup': return 'Đăng ký';
      case 'forgot-password': return 'Gửi yêu cầu';
      case 'reset-password': return 'Đặt lại mật khẩu';
      default: return 'Xác nhận';
    }
  };

  const shouldShowSocialLogin: boolean = ['signin', 'signup'].includes(type);
  const activeFormik = getActiveFormik();

  return (
    <div
      className="flex items-center justify-center h-screen w-full bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: `url(${imagePath.signinBg})` }}
    >
      <div className="flex flex-col px-24 py-12 bg-white rounded-xl shadow-xl w-[600px] items-center relative overflow-hidden z-10">
        <Logo width={288} height={81} className="mb-11" />

        <form className="w-full" onSubmit={activeFormik.handleSubmit} noValidate>
          {renderFormContent()}

          <LoginButton
            className="w-full"
            type="submit"
            disabled={isSubmitting || !activeFormik.isValid}
          >
            {getButtonText()}
          </LoginButton>

          {shouldShowSocialLogin && <SocialLoginButtons />}
        </form>

        <DecorativeElements />
      </div>
      <WhiteWave />
    </div>
  );
}
