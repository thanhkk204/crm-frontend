import type {
  ICheckRedirectResponse,
  IHandlerRefreshToken,
} from '@/types/middleware';
import { X_TOKEN_REFRESHED } from '@/constants/auth';
import {
  getRefreshTokenMiddleware,
  removeTokenMiddleware,
  setTokensMiddleware,
} from '@/helpers/middleware';
import { getRenewToken } from '@/services/server/get-renew-token';
import {
  redirectHomeMiddleware,
  redirectLoginMiddleware,
} from './redirect-middleware';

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

const MAX_RETRY_ATTEMPTS = 3;
const RETRY_DELAY = 1000; // 1 second

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const handlerRefreshToken = async ({
  isPageLogin,
  locale,
  request,
  response,
}: IHandlerRefreshToken) => {
  if (response.headers.has(X_TOKEN_REFRESHED)) {
    return response; // Nếu đã refresh rồi, chỉ trả về response hiện tại
  }

  let retryCount = 0;
  while (retryCount < MAX_RETRY_ATTEMPTS) {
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

      // Nếu không có dataToken, thử lại sau một khoảng thời gian
      retryCount++;
      if (retryCount < MAX_RETRY_ATTEMPTS) {
        await delay(RETRY_DELAY);
        continue;
      }
    } catch (error) {
      console.error('Error refreshing token:', error);
      retryCount++;
      if (retryCount < MAX_RETRY_ATTEMPTS) {
        await delay(RETRY_DELAY);
        continue;
      }
    }
  }

  // Nếu đã thử hết số lần cho phép mà vẫn không thành công
  return checkRedirectResponseOrLogin({
    locale,
    request,
    response,
    isPageLogin,
  });
};
