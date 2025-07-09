import type { IPayloadParamsProps } from '@/types/default';
import type { Metadata } from 'next';
import { PostHogProvider } from '@/components/analytics/PostHogProvider';
import { Toaster } from '@/components/shadcn-ui/sonner';
import ApolloWrapperProvider from '@/contexts/apollo-provider';
import NextIntlClientCustomProvider from '@/contexts/next-intl-client-custom-provider';
import { routing } from '@/libs/i18nNavigation';
import { cn } from '@/utils/cn';
import { getMessages } from 'next-intl/server';
import { Nunito } from 'next/font/google';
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

const nutito = Nunito({
  subsets: ['cyrillic-ext', 'cyrillic', 'latin', 'latin-ext', 'vietnamese'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-nutito',
});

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
      <body suppressHydrationWarning className={cn('bg-[#f9fafc]', nutito.className)}>
        <ApolloWrapperProvider>
          <NextIntlClientCustomProvider locale={locale} messages={messages}>
            <PostHogProvider>
              {children}
            </PostHogProvider>
          </NextIntlClientCustomProvider>
        </ApolloWrapperProvider>

        <Toaster duration={1000} richColors position="bottom-right" />
      </body>
    </html>
  );
}
