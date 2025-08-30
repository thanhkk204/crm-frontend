import type { AuthTokenPair } from '@/generated/graphql';
import type { NextRequest, NextResponse } from 'next/server';
import { ACCESS_TOKEN, REFRESH_TOKEN } from '@/constants/auth';

export const getAccessTokenMiddleware = (request: NextRequest) => {
  return request.cookies.get(ACCESS_TOKEN)?.value;
};

export const getRefreshTokenMiddleware = (request: NextRequest) => {
  return request.cookies.get(REFRESH_TOKEN)?.value;
};

export const setAccessTokenMiddleware = (
  token: string,
  respone: NextResponse,
) => {
  return respone.cookies.set(ACCESS_TOKEN, token, {
    path: '/',
    secure: true,
  });
};

export const setRefreshTokenMiddleware = (
  token: string,
  respone: NextResponse,
) => {
  return respone.cookies.set(REFRESH_TOKEN, token, {
    path: '/',
    secure: true,
  });
};

export const setTokensMiddleware = (
  auth: AuthTokenPair,
  respone: NextResponse,
) => {
  setAccessTokenMiddleware(auth.accessToken.token, respone);
  setRefreshTokenMiddleware(auth.refreshToken.token, respone);
};

export const removeTokenMiddleware = (respone: NextResponse) => {
  respone.cookies.delete(ACCESS_TOKEN);
  respone.cookies.delete(REFRESH_TOKEN);
  return respone;
};
