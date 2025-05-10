import AuthPage from '@/components/auth/auth';

export const metadata = {
  title: 'Quên mật khẩu',
  description: 'Khôi phục mật khẩu của bạn',
};

const ForgotPasswordPage = () => {
  // Instead of wrapping params in Promise.resolve,
  // adjust the component to match the expected props type
  return (<AuthPage type="forgot-password" />);
};

export default ForgotPasswordPage;
