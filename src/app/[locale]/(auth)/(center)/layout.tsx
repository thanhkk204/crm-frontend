import { DecorativeElements } from '@/components/auth/decorative-elements';
import Logo from '@/components/ui/logo';
import { WhiteWave } from '@/components/whitewave/whitewave';
import { imagePath } from '@/configs/image-path';
import { setRequestLocale } from 'next-intl/server';

export default async function AuthLayout(props: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await props.params;
  setRequestLocale(locale);

  return (
    <div className="flex min-h-screen items-center justify-center">
      <div
        className="flex items-center justify-center h-screen w-full bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${imagePath.signinBg})` }}
      >
        <div className="flex flex-col px-24 py-12 bg-white rounded-xl shadow-xl w-[600px] items-center relative overflow-hidden z-10">
          <Logo width={288} height={81} className="mb-11" />
          {props.children}
          <DecorativeElements />
        </div>
        <WhiteWave />
      </div>
    </div>
  );
}
