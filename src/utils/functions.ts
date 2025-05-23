import type { ICurrentUser } from '@/types/graphql/users/current-user';
import { joinPathParent } from './join-url';

export const numberMoneyVND = (num: string | number) => {
  let t = '0';
  if (num) {
    if (typeof num === 'string') {
      num = Number(num);
    }
    t = num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  }
  return t;
};

export const joinFullName = (user?: ICurrentUser | null) => {
  return `${user?.firstName?.trim() ?? ''} ${user?.lastName?.trim() ?? ''}`?.trim() || user?.email;
};

export const joinImageApi = (src?: string) => {
  return src ? joinPathParent('files', src ?? '') : '';
};
