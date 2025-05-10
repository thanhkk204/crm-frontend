// Auth page types
export type AuthType = 'signin' | 'signup' | 'forgot-password' | 'reset-password';

export type AuthPageProps = {
  params: Promise<{ locale: string }>;
  type: AuthType;
  searchParams?: Record<string, string | string[] | undefined>;
};

// Form value types
export type SignInFormValues = {
  username: string;
  password: string;
  savePassword: boolean;
};

export type ForgotPasswordFormValues = {
  username: string;
};

export type SignUpFormValues = {
  username: string;
  password: string;
  confirmPassword: string;
  email: string;
  agreeToTerms: boolean;
};

export type ResetPasswordFormValues = {
  password: string;
  confirmPassword: string;
};

export type FormValues = SignInFormValues | ForgotPasswordFormValues | SignUpFormValues | ResetPasswordFormValues;
