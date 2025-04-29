import type { ILocaleSupport } from '@/types/default';
import { imagePath } from './image-path';

export const locales: ILocaleSupport[] = [
  {
    locale: 'vi',
    logo: imagePath.countryVN,
    title: 'Tiếng việt',
  },

  {
    locale: 'en',
    logo: imagePath.countryGB,
    title: 'Tiếng anh',
  },
];
