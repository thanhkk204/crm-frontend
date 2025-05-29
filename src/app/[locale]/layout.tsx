import type { IPayloadParamsProps } from '@/types/default';
import type { Metadata } from 'next';
import { PostHogProvider } from '@/components/analytics/PostHogProvider';
import { Toaster } from '@/components/shadcn-ui/sonner';
import ApolloWrapperProvider from '@/contexts/apollo-provider';
import NextIntlClientCustomProvider from '@/contexts/next-intl-client-custom-provider';
import RecoilRootProvider from '@/contexts/recoil-root-provider';
import { routing } from '@/libs/i18nNavigation';
import { getMessages } from 'next-intl/server';
import '@/styles/global.css';

export const metadata: Metadata = {
  icons: [
    {
      rel: 'apple-touch-icon',
      url: '/apple-touch-icon.png',
    },
    {
      rel: 'icon',
      type: 'image/png',
      sizes: '32x32',
      url: '/favicon-32x32.png',
    },
    {
      rel: 'icon',
      type: 'image/png',
      sizes: '16x16',
      url: '/favicon-16x16.png',
    },
    {
      rel: 'icon',
      url: '/favicon.ico',
    },
  ],
};

export function generateStaticParams() {
  return routing.locales.map(locale => ({ locale }));
}

export default async function RootLayout({ params, children }: IPayloadParamsProps<object, object, true>) {
  const { locale } = await params;
  // Using internationalization in Client Components
  const messages = await getMessages();

  // The `suppressHydrationWarning` attribute in <body> is used to prevent hydration errors caused by Sentry Overlay,
  // which dynamically adds a `style` attribute to the body tag.

  return (
    <html lang={locale}>
      <body suppressHydrationWarning className="bg-[#F5F5F5]">
        <ApolloWrapperProvider>
          <NextIntlClientCustomProvider locale={locale} messages={messages}>
            <RecoilRootProvider>
              <PostHogProvider>
                {children}
              </PostHogProvider>
            </RecoilRootProvider>
          </NextIntlClientCustomProvider>
        </ApolloWrapperProvider>

        <Toaster duration={1000} richColors position="bottom-right" />
      </body>
    </html>
  );
}
