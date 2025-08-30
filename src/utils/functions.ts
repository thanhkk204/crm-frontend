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
  return (
    `${user?.name?.firstName?.trim() ?? ''} ${user?.name?.lastName?.trim() ?? ''}`?.trim()
    || user?.userEmail
    || ''
  );
};

export const joinImageApi = (src?: string) => {
  return src ? joinPathParent('files', src ?? '') : '';
};

export const getInitials = (name?: string, limit: number = 1): string => {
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

export const fixToJsonString = (str: string) => {
  return str
    .replace(/([,{]\s*)(\w+)\s*:/g, '$1"$2":') // Thêm dấu " quanh key
    .replace(/,(\s*[}\]])/g, '$1'); // Xóa dấu phẩy thừa trước } hoặc ]
};

export function convertTextareaObjectToJson(raw: string): any | null {
  try {
    const wrapped = raw.trim().startsWith('{') ? raw : `{${raw}}`;

    const fixed = wrapped
      // Thêm dấu ngoặc kép quanh key
      .replace(/([,{]\s*)(\w+)\s*:/g, '$1"$2":')
      // Thêm dấu phẩy nếu thiếu
      .replace(
        /(".*?"|\d+)[\t\v\f\r \xA0\u1680\u2000-\u200A\u2028\u2029\u202F\u205F\u3000\uFEFF]*\n\s*"?\w+":/g,
        match => match.replace(/\n/, ',\n'),
      )
      // Bỏ dấu phẩy thừa
      .replace(/,(\s*[}\]])/g, '$1');

    return JSON.parse(fixed);
  } catch {
    return null;
  }
}
