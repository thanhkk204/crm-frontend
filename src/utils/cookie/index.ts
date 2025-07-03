import type { ISetCookie } from '@/types/cookie';
import Cookies from 'js-cookie';

const secure = false;

export const setCookie = ({ data, key, expiresIn }: ISetCookie) => {
  Cookies.set(key, data ?? '', {
    secure,
    expires: expiresIn,
  });
};

export const removeCookie = (key: string) => {
  Cookies.remove(key, {
    secure,
  });
};

export const getCookie = (key: string) => {
  return Cookies.get(key);
};
