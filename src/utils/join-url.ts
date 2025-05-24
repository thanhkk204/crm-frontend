// Không sử dụng import alias trong file này có thể chạy codegen lỗi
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

export const removeLanguagePathName = (pathName: string | null) => {
  const paths = (pathName ?? '').split('/')?.slice(2);
  paths.unshift('');
  return paths.join('/');
};

export const getLanguagePathName = (pathName: string | null) => {
  return (pathName ?? '').split('/')?.[1];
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
