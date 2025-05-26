import type { PropsWithChildren, RefAttributes, SVGProps } from 'react';

export type ILocaleSupport = {
  title: string;
  logo: string;
  locale: string;
};

export type IDefaultIcon = RefAttributes<SVGSVGElement> & SVGProps<SVGSVGElement> & {
  size?: number;
};

export type IPayloadParamsProps<T extends object = object, P extends object = object> = {
  params: Promise<{ locale: string } & P>;
} & T & PropsWithChildren;

export type IRedirectUrl = {
  path: string;
  baseUrl: string;
};
