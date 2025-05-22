import type { GetAuthTokensFromLoginTokenMutation } from '@/generated/graphql';
import type { ISetCookieExtend } from '@/types/cookie';
import { ACCESS_TOKEN, REFRESH_TOKEN } from '@/constants/auth';
import { getCookie, removeCookie, setCookie } from '.';

export const setAccessToken = ({
  data,
  expiresIn,
}: ISetCookieExtend) => {
  return setCookie({
    data,
    expiresIn,
    key: ACCESS_TOKEN,
  });
};

export const setRefreshToken = ({
  data,
  expiresIn,
}: ISetCookieExtend) => {
  return setCookie({
    data,
    expiresIn,
    key: REFRESH_TOKEN,
  });
};

export const getAccessToken = () => {
  return getCookie(ACCESS_TOKEN);
};

export const getRefreshToken = () => {
  return getCookie(REFRESH_TOKEN);
};

export const removeAccessToken = () => {
  return removeCookie(ACCESS_TOKEN);
};

export const removeRefreshToken = () => {
  return removeCookie(REFRESH_TOKEN);
};

export const setAuthToken = (object?: GetAuthTokensFromLoginTokenMutation | null) => {
  if (!object) {
    return;
  }
  const data = object?.getAuthTokensFromLoginToken?.tokens;
  setAccessToken({
    data: data?.accessToken?.token,
    expiresIn: new Date(data?.accessToken?.expiresAt),
  });

  setRefreshToken({
    data: data?.refreshToken?.token,
    expiresIn: new Date(data?.refreshToken?.expiresAt),
  });
};

export const removeAuthToken = () => {
  removeAccessToken();
  removeRefreshToken();
};
