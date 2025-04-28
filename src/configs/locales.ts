import type { ILocaleSupport } from '@/types/default';
import { countryGB, countryVN } from '../public/images';

export const locales: ILocaleSupport[] = [
  {
    locale: 'vi',
    logo: countryVN,
    title: 'Tiếng việt',
  },

  {
    locale: 'en',
    logo: countryGB,
    title: 'Tiếng anh',
  },
];
