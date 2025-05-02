import type { RefAttributes, SVGProps } from 'react';

export type ILocaleSupport = {
  title: string;
  logo: string;
  locale: string;
};

export type IDefaultIcon = RefAttributes<SVGSVGElement> & SVGProps<SVGSVGElement> & {
  size?: number;
};
