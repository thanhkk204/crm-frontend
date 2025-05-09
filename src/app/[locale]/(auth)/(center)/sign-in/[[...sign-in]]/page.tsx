import AuthPage from '@/components/auth/auth';

export const metadata = {
  title: 'Đăng nhập',
  description: 'Đăng nhập vào tài khoản của bạn',
};

const SignInPage = ({
  params,
}: {
  params: {
    locale: string;
  };
}) => {
  return (<AuthPage params={Promise.resolve(params)} type="signin" />
  );
};

export default SignInPage;
