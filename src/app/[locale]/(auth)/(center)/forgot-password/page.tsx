import AuthPage from '@/components/auth/auth';

export const metadata = {
  title: 'Quên mật khẩu',
  description: 'Khôi phục mật khẩu của bạn',
};

const ForgotPasswordPage = ({
  params,
}: {
  params: {
    locale: string;
  };
}) => {
  return (<AuthPage params={Promise.resolve(params)} type="forgot-password" />);
};

export default ForgotPasswordPage;
