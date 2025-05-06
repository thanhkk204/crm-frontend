'use client';
import type { IGetValueSelect, IOptionSelect } from '@/types/fields';
import { convertViToEn } from './convert-vi-to-en';

export const checkboxValueSelected = (newValue: any[], value: any) => {
  let arrValues = [...newValue];
  if (arrValues.includes(value)) {
    arrValues = arrValues?.filter(item => item !== value);
  } else {
    arrValues.push(value);
  }
  return arrValues;
};

export const renderDefaultValue = (newValue?: any, value?: any) => {
  if (typeof value === 'boolean') {
    return !newValue;
  }
  return newValue === value ? '' : value;
};

export const filterOptionSelect = (
  options: IOptionSelect[],
  search: string,
) => {
  return options?.filter?.((option) => {
    const newLabel = convertViToEn(option?.label);
    const newSearch = convertViToEn(search);
    return newLabel.includes(newSearch);
  });
};

export const getValues = (
  newValue: any,
  newOptionMap: Map<string | number | boolean, IOptionSelect>,
  isMulti?: boolean,
): IGetValueSelect => {
  if (isMulti) {
    if (!Array.isArray(newValue) || newValue.length === 0) {
      return {};
    }
    const originValue = newValue?.map(value => newOptionMap.get(value));
    return { values: newValue, originValue } as any;
  }
  const foundOption = newOptionMap.get(newValue);
  return {
    values: foundOption?.value,
    originValue: foundOption,
  };
};
