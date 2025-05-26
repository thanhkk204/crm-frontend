import type { ICheckRedirectResponse, IHandlerRefreshToken } from '@/types/middleware';
import { X_TOKEN_REFRESHED } from '@/constants/auth';
import { getRefreshTokenMiddleware, removeTokenMiddleware, setTokensMiddleware } from '@/helpers/middleware';
import { getRenewToken } from '@/services/server/get-renew-token';
import { redirectHomeMiddleware, redirectLoginMiddleware } from './redirect-middleware';

export const checkRedirectResponseOrLogin = ({
  locale,
  request,
  response,
  isPageLogin,
}: ICheckRedirectResponse) => {
  if (isPageLogin) {
    return removeTokenMiddleware(response);
  } else {
    return redirectLoginMiddleware({ locale, request });
  }
};

export const checkRedirectResponseOrHome = ({
  locale,
  request,
  response,
  isPageLogin,
}: ICheckRedirectResponse) => {
  if (!isPageLogin) {
    return response;
  } else {
    return redirectHomeMiddleware({ locale, request });
  }
};

export const handlerRefreshToken = async ({
  isPageLogin,
  locale,
  request,
  response,
}: IHandlerRefreshToken) => {
  if (response.headers.has(X_TOKEN_REFRESHED)) {
    return response; // Nếu đã refresh rồi, chỉ trả về response hiện tại
  }
  try {
    const refreshToken = getRefreshTokenMiddleware(request);
    if (!refreshToken) {
      return checkRedirectResponseOrLogin({
        locale,
        request,
        response,
        isPageLogin,
      });
    }
    const dataToken = await getRenewToken(refreshToken);
    if (dataToken) {
      setTokensMiddleware(dataToken, response);
      response.headers.set(X_TOKEN_REFRESHED, '1');
      return checkRedirectResponseOrHome({
        locale,
        request,
        response,
        isPageLogin,
      });
    }
    return checkRedirectResponseOrLogin({
      locale,
      request,
      response,
      isPageLogin,
    });
  } catch {
    return checkRedirectResponseOrLogin({
      locale,
      request,
      response,
      isPageLogin,
    });
  }
};
