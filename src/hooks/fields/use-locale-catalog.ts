'use client';
import type { Locale } from 'date-fns/locale';
import { useAuth } from '@/contexts/auth-provider';
import { getDateFnsLocale } from '@/utils/date/get-date-fns-locale';
import { enUS } from 'date-fns/locale';
import { useEffect, useMemo, useState } from 'react';

export const useLocaleCatalog = () => {
  const { workspaceMember } = useAuth();
  const [locale, setLocale] = useState<Locale | undefined>();

  useEffect(() => {
    let cancelled = false;
    getDateFnsLocale(workspaceMember?.locale).then((result) => {
      if (!cancelled) {
        setLocale(result);
      }
    });

    return () => {
      cancelled = true;
    };
  }, [workspaceMember?.locale]);

  return useMemo(() => {
    return {
      locale: workspaceMember?.locale,
      localeCatalog: locale || enUS,
    };
  }, [workspaceMember?.locale, locale]);
};
