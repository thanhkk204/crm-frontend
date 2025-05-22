import { ForgotPasswordForm } from '@/components/auth/forgot-password-form';

export const metadata = {
  title: 'Quên mật khẩu',
  description: 'Khôi phục mật khẩu',
};

const ForgotPasswordPage = () => {
  // Instead of wrapping params in Promise.resolve,
  // adjust the component to match the expected props type
  return (<ForgotPasswordForm />);
};

export default ForgotPasswordPage;
