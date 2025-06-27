import type { IWorkspaceMember } from '@/types/graphql/users/current-user';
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

export const joinFullName = (user?: Partial<IWorkspaceMember> | null) => {
  return (`${user?.name?.firstName?.trim() ?? ''} ${user?.name?.lastName?.trim() ?? ''}`?.trim() || user?.userEmail) || '';
};

export const joinImageApi = (src?: string) => {
  return src ? joinPathParent('files', src ?? '') : '';
};

export const getInitials = (name?: string) => {
  if (!name) {
    return '';
  }
  return name[0];
};

export const jointLabelOption = (...arg: any[]) => {
  return arg.filter(Boolean).join(' · ');
};
