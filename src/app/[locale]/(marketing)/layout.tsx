import { BaseTemplate } from '@/templates/base-template';
import { setRequestLocale } from 'next-intl/server';

export default async function Layout(props: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await props.params;
  setRequestLocale(locale);

  return (
    <BaseTemplate>
      <div className="py-7 pr-5">
        {props.children}
      </div>
    </BaseTemplate>
  );
}
