'use client';

import FormDivider from '@/components/auth/form-divider';
import { Button } from '@/components/shadcn-ui/button';
import React from 'react';
import { FaFacebook } from 'react-icons/fa6';
import { FcGoogle } from 'react-icons/fc';

type SocialLoginButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  icon: React.ReactNode;
  label?: string;
};

export const SocialLoginButton: React.FC<SocialLoginButtonProps> = ({
  icon,
  label,
  className = '',
  ...props
}) => (
  <Button
    variant="outline"
    className={`w-full flex items-center justify-center gap-2 ${className}`}
    {...props}
  >
    {icon}
    {label && <span>{label}</span>}
  </Button>
);

export const SocialLoginButtons: React.FC = () => (
  <>
    <FormDivider />
    <div className="flex items-center justify-center gap-4">
      <SocialLoginButton
        icon={<FcGoogle className="w-5 h-5" />}
        aria-label="Login with Google"
      />
      <SocialLoginButton
        icon={<FaFacebook className="w-5 h-5 text-blue-600" />}
        aria-label="Login with Facebook"
      />
    </div>
  </>
);
