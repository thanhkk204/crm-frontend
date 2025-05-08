'use client';

import { LoginButton } from '@/components/button-actions/button-login';
import CheckboxField from '@/components/custom-fields/control-field/checkbox-field';
import { InputField } from '@/components/custom-fields/text-field/input-field';
import InputPasswordField from '@/components/custom-fields/text-field/input-password-field';

import { Button } from '@/components/shadcn-ui/button';
import LinkLanguage from '@/components/ui/link-language';
import Logo from '@/components/ui/logo';
import { WhiteWave } from '@/components/whitewave/whitewave';
import { imagePath } from '@/configs/image-path';
import { signInValidationScheme } from '@/validations/SignInValidation';

import { useFormik } from 'formik';
import { useState } from 'react';
import { FaFacebook } from 'react-icons/fa6';
import { FcGoogle } from 'react-icons/fc';
import { toFormikValidationSchema } from 'zod-formik-adapter';

type ISignInPageProps = {
  params: Promise<{ locale: string }>;
};

// Form validation schema - using inline validation instead of Yup

// Input field styles using Tailwind classes
const inputFieldClass = 'w-full rounded-lg border border-gray-300 p-3.5 pr-10 text-base outline-none transition-colors focus:border-blue-500 h-auto';

// Form section components
const FormDivider = () => (
  <div className="flex items-center justify-between w-full my-6">
    <div className="h-px bg-gray-300 flex-1" />
    <span className="mx-4 text-sm text-gray-500">Hoặc đăng nhập với</span>
    <div className="h-px bg-gray-300 flex-1" />
  </div>
);

const SocialLoginButtons = () => (
  <div className="flex items-center justify-center gap-4">
    <Button variant="outline" className="w-full">
      <FcGoogle className="w-5 h-5" />
    </Button>
    <Button variant="outline" className="w-full">
      <FaFacebook className="w-5 h-5 text-blue-600" />
    </Button>
  </div>
);

const DecorativeElements = () => (
  <>
    <div className="w-[200px] h-[200px] rounded-full bg-gradient-to-t from-[#FF9500] to-[#FFC76B] absolute top-5 -right-[110px]" />
    <div className="w-[150px] h-[150px] rounded-full bg-gradient-to-t from-[#FF9500] to-[#FFC76B] absolute bottom-20 -left-[90px]" />
  </>
);

export default function SignInPage(_props: ISignInPageProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSignIn = async (_values: { username: string; password: string; savePassword?: boolean }) => {
    try {
      setIsSubmitting(true);
      // Authentication logic would go here
    } catch (error) {
      console.error('Login error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const formik = useFormik({
    initialValues: {
      username: '',
      password: '',
      savePassword: false,
    },
    onSubmit: handleSignIn,
    validationSchema: toFormikValidationSchema(signInValidationScheme),
  });
  return (
    <div
      className="flex items-center justify-center h-screen w-full bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: `url(${imagePath.signinBg})` }}
    >
      <div className="flex flex-col px-24 py-12 bg-white rounded-xl shadow-xl w-[600px] items-center relative overflow-hidden z-10">
        <Logo width={288} height={81} className="mb-11" />

        <form className="w-full" onSubmit={formik.handleSubmit}>
          <InputField
            formik={formik}
            label="Tên đăng nhập"
            placeholder="Nhập tên đăng nhập"
            name="username"
            autoComplete="new-username"
            className={`${inputFieldClass}`}
            classWapper="mb-4"
          />
          <InputPasswordField
            formik={formik}
            name="password"
            placeholder="Nhập mật khẩu"
            label="Mật khẩu"
            autoComplete="new-password"
            className={inputFieldClass}
          />
          <div className="flex items-center justify-between w-full my-6">
            <div>
              <CheckboxField
                name="savePassword"
                label="Nhớ mật khẩu"
                formik={formik}
              />
            </div>
            <LinkLanguage href="/forgot-password" className="text-sm text-black hover:text-blue-500 transition-colors">
              Quên mật khẩu?
            </LinkLanguage>
          </div>

          <LoginButton
            className="w-full"
            type="submit"
            disabled={isSubmitting || !formik.isValid}
          >
            {isSubmitting ? 'Đang xử lý...' : 'Đăng nhập'}
          </LoginButton>

          <FormDivider />
          <SocialLoginButtons />
        </form>

        <DecorativeElements />
      </div>
      <WhiteWave />
    </div>
  );
}
