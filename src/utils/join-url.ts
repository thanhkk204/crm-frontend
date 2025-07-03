// Không sử dụng import alias trong file này có thể chạy codegen lỗi
import { AppConfig } from './app-config';

export const joinUrl = (dir?: string, BASE_URL: string = '/', link = '/') => {
  const maxlength = BASE_URL.length;
  const str = BASE_URL.substring(maxlength - 1, maxlength);
  if (str !== link) {
    BASE_URL += link;
  }

  if (dir) {
    dir = dir.replace(/^\/+/, '');
    return `${BASE_URL}${dir}`;
  } else {
    let url = BASE_URL;
    if (url && url?.length > 1) {
      url = url.replace(/\/+$/, '');
    }
    return url;
  }
};

export const joinPathParent = (...arg: string[]) => {
  let str = '';
  if (arg && arg?.length > 0) {
    arg.forEach((item) => {
      str = joinUrl(item, str);
    });
  }
  const isReplace = str?.startsWith('/http') || str?.startsWith('/https');
  return isReplace ? str.replace(/^\/+/, '') : str;
};

export const getLanguagePathName = (pathName: string | null) => {
  const locale = (pathName ?? '').split('/')?.[1] ?? '';
  return AppConfig.locales.includes(locale) ? locale : AppConfig.defaultLocale;
};

export const removeLanguagePathName = (pathName: string | null, locale?: string) => {
  const genLocale = locale || getLanguagePathName(pathName);
  const paths = (pathName ?? '').split('/')?.slice(genLocale === AppConfig.defaultLocale ? 1 : 2);
  paths.unshift('');
  return paths.join('/');
};

export const joinTags = (...tags: string[]) => {
  return tags.join(',');
};

export const formatReplaceKey = (key: string, ...arg: string[]) => {
  let i = 0;
  return key.replace(/_/g, (match) => {
    const value = arg?.[i];
    i++;
    if (value !== undefined) {
      return value;
    }
    return match; // trường hợp không khớp với các mẫu
  });
};
