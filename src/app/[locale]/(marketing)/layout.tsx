import { SIDEBAR_TOGGLE } from '@/constants/app';
import { BaseTemplate } from '@/templates/base-template';
import { setRequestLocale } from 'next-intl/server';
import { cookies } from 'next/headers';

export default async function Layout(props: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await props.params;
  setRequestLocale(locale);
  const cookiesAwait = await cookies();
  const value = cookiesAwait.get(SIDEBAR_TOGGLE)?.value;

  return (
    <BaseTemplate sidebarInit={value === 'true'}>
      <div className="py-7 pr-5">
        {props.children}
      </div>
    </BaseTemplate>
  );
}
