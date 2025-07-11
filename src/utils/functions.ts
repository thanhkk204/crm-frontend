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

export const getInitials = (
  name?: string,
  limit: number = 1,
): string => {
  if (!name) {
    return '';
  }
  // Tách từ và loại bỏ khoảng trắng thừa
  const parts = name.trim().split(/\s+/).filter(Boolean);

  // Lấy chữ cái đầu của mỗi từ
  const initials = parts.map(part => (part?.[0] ?? '').toUpperCase());

  // Giới hạn nếu có limit
  return initials.slice(0, limit).join('');
};

export const jointLabelOption = (...arg: any[]) => {
  return arg.filter(Boolean).join(' · ');
};
