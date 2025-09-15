import { createNavigation } from 'next-intl/navigation';
import { defineRouting } from 'next-intl/routing';
import { AppConfig } from '@/utils/app-config';

export const routing = defineRouting({
  locales: AppConfig.locales,
  localePrefix: AppConfig.localePrefix,
  defaultLocale: AppConfig.defaultLocale,
  alternateLinks: AppConfig.alternateLinks,
  localeDetection: AppConfig.localeDetection,
});

export const { usePathname, useRouter } = createNavigation(routing);
