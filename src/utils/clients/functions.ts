'use client';

export const randomUUID = () => {
  if ('crypto' in window) {
    return window.crypto.randomUUID();
  }
  return '';
};

export const sliceString = (str: string, length = 15, h = '...') => {
  let newStr = str;

  if (str && typeof str === 'string') {
    if (str.length > length) {
      newStr = newStr.slice(0, length);
      newStr += h;
    }
  }
  return newStr;
};
