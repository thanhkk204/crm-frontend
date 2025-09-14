import type { IRedirectUrl } from '@/types/default';
import type { IPayloadDefaultRequest } from '@/types/middleware';
import { NextResponse } from 'next/server';
import { routerPath } from '@/configs/router-path';
import { removeTokenMiddleware } from '@/helpers/middleware';
import { AppConfig } from '../app-config';
import { joinPathParent } from '../join-url';

export const redirectUrl = ({ path, baseUrl }: IRedirectUrl) => {
  const url = new URL(path, baseUrl);
  return NextResponse.redirect(url);
};

export const localePath = (lang: string) => {
  return lang === AppConfig?.defaultLocale ? '' : lang;
};

export const getPathHomePage = (lang: string) => {
  return joinPathParent(localePath(lang), routerPath.home);
};

export const getPathLoginPage = (lang: string) => {
  return joinPathParent(localePath(lang), routerPath.signIn);
};

export const redirectLoginMiddleware = ({
  locale,
  request,
}: IPayloadDefaultRequest) => {
  const respone = redirectUrl({
    baseUrl: request.url,
    path: getPathLoginPage(locale),
  });
  return removeTokenMiddleware(respone);
};

export const redirectHomeMiddleware = ({
  locale,
  request,
}: IPayloadDefaultRequest) => {
  return redirectUrl({
    baseUrl: request.url,
    path: getPathHomePage(locale),
  });
};

export const isLoginPage = (lang: string, pathName: string) => {
  return getPathLoginPage(lang) === pathName;
};
export const isHomePage = (lang: string, pathName: string) => {
  return getPathHomePage(lang) === pathName;
};
