'use client';
import type { AbstractIntlMessages, IntlError } from 'next-intl';
import type { FC, PropsWithChildren } from 'react';
import { NextIntlClientProvider } from 'next-intl';
import { useCallback } from 'react';

type NextIntlClientCustomProviderProps = {
  messages?: AbstractIntlMessages;
  locale?: string;
} & PropsWithChildren;

const NextIntlClientCustomProvider: FC<NextIntlClientCustomProviderProps> = ({
  children,
  locale,
  messages,
}) => {
  const handleError = useCallback((error: IntlError) => {
    if (error.code === 'MISSING_MESSAGE') {
      return undefined;
    }
  }, []);
  return (
    <NextIntlClientProvider
      locale={locale}
      onError={handleError}
      messages={messages}
    >
      {children}
    </NextIntlClientProvider>
  );
};

export default NextIntlClientCustomProvider;
