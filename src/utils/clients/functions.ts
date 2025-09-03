'use client';

import { isEqual, transform } from 'lodash-es';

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

export const diffObjects = (obj1: object, obj2: object) => {
  return transform(
    obj2,
    (result, value, key) => {
      if (!isEqual(value, obj1[key])) {
        result[key] = value;
      }
    },
    {},
  );
};

export const getFirstValue = (prevData: object = {}) => {
  const key = Object.keys(prevData)?.[0] ?? '';
  return {
    value: (prevData as any)?.[key],
    key,
  };
};

export const updateQueryData = (prevData?: object, fetchMoreResult?: object): any => {
  const key = Object.keys(prevData ?? {})?.[0] ?? '';
  if (!fetchMoreResult) {
    return prevData;
  }
  const currentPrev = (prevData as any)?.[key] ?? {};
  const currentResult = (fetchMoreResult as any)?.[key] ?? {};
  return {
    [key]: {
      ...currentPrev,
      edges: [...(currentPrev?.edges ?? []), ...(currentResult?.edges ?? [])],
      pageInfo: currentResult?.pageInfo,
    },
  };
};
