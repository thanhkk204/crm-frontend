import AuthPage from '@/components/auth/auth';

export const metadata = {
  title: 'Đăng nhập',
  description: 'Đăng nhập vào tài khoản của bạn',
};

const SignInPage = () => {
  return (<AuthPage type="signin" />
  );
};

export default SignInPage;
