import type { ISetCookieExtend } from '@/types/cookie';
import { SIDEBAR_TOGGLE } from '@/constants/app';
import { removeCookie, setCookie } from '.';

export const setCookieSidebarToggle = ({
  data,
  expiresIn,
}: ISetCookieExtend) => {
  setCookie({
    key: SIDEBAR_TOGGLE,
    data,
    expiresIn,
  });
};

export const removeCookieSidebarToggle = () => {
  removeCookie(SIDEBAR_TOGGLE);
};
