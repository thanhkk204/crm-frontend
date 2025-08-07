'use client';

import type { TCheckFileErrorType, TCheckFuc, TCheckFucReturn, TCheckValidateFiles } from '@/types/fields';
import { arrSizeString, fileSupportExtension, imageSupportExtension, objConvertExtension, objMsgErrorFile, videoSupportExtension } from '@/configs/validate-file';

export const sliceFile = (type: string) => type.split('/')[1];

export const convertToSize = (size: number, unit: number = 2) =>
  1024 ** unit * size;

export const changeMsg = (msg: string, values?: any) => {
  return msg.replace(/__/g, values);
};

export const validateCheckFileType: TCheckFuc = ({ file, msg, values }): TCheckFucReturn => {
  const extensionFile = sliceFile(file.type);
  if (Array.isArray(values) && !values.includes(extensionFile ?? '')) {
    const newArray = values?.map(
      item =>
        objConvertExtension?.[item as keyof typeof objConvertExtension] || item,
    );
    const newMsg = changeMsg(msg, newArray?.join(', '));
    return { msg: newMsg, values };
  }
};

export const validateCheckSize: TCheckFuc = ({ file, msg, values }): TCheckFucReturn => {
  if ((values && Array.isArray(values)) || typeof values === 'string') {
    return;
  }
  const isNumber = typeof values === 'number';
  const unit = (isNumber ? undefined : values?.unit) ?? 2;
  const value = isNumber ? values : values?.value;
  const fileSize = convertToSize(value, unit);
  const isError = file.size <= fileSize;
  if (!isError) {
    const newMsg = changeMsg(msg, `${value}${arrSizeString[unit - 1]}`);
    return { msg: newMsg, values };
  }
};

export const validateWidthHeight: TCheckFuc = ({
  file,
  values,
  msg,
  isMax,
}) => {
  return new Promise((resolve) => {
    const img = new Image();
    const src = URL.createObjectURL(file);
    img.src = src;

    img.onload = function () {
      const width = img.width;
      const height = img.height;

      URL.revokeObjectURL(src);
      if (Array.isArray(values)) {
        const wValue = Number.parseFloat(values[0] ?? '0');
        const hValue = Number.parseFloat((values[1] || values[0]) ?? '0');
        const isCheck = isMax
          ? width < wValue && height < hValue
          : width > wValue && height > hValue;
        if (!isCheck) {
          const newMsg = changeMsg(msg, `${wValue} * ${hValue}px`);
          resolve({ values, msg: newMsg });
        }
        resolve();
      }
    };

    img.onerror = function () {
      resolve();
    };
  });
};

export const checkValidateFiles = async ({
  checkFileError,
  file,
  count,
  msg,
}: TCheckValidateFiles) => {
  let isErrorFile = false;
  for (const obj of checkFileError) {
    const { checkFuc, ...spread } = obj;
    const isError = await checkFuc({ file, ...spread });
    if (isError) {
      count += 1;
      msg = isError.msg;
      isErrorFile = true;
      break;
    }
  }
  return {
    countFile: count,
    msgToast: msg,
    isErrorFile,
  };
};

export const renderImageCheckFileError = (
  valueSize: TCheckFileErrorType['values'] = 2,
): TCheckFileErrorType[] => {
  return [
    {
      values: imageSupportExtension,
      msg: objMsgErrorFile.typeFile,
      checkFuc: validateCheckFileType,
    },

    {
      values: valueSize,
      msg: objMsgErrorFile.fileSize,
      checkFuc: validateCheckSize,
    },
  ];
};

export const renderMediaCheckFileError = (
  valueSize: TCheckFileErrorType['values'] = 5,
): TCheckFileErrorType[] => {
  return [
    {
      values: [...videoSupportExtension, ...imageSupportExtension],
      msg: objMsgErrorFile.typeFile,
      checkFuc: validateCheckFileType,
    },

    {
      values: valueSize,
      msg: objMsgErrorFile.fileSize,
      checkFuc: validateCheckSize,
    },
  ];
};

export const renderFileCheckFileError = (
  valueSize: TCheckFileErrorType['values'] = 5,
): TCheckFileErrorType[] => {
  return [
    {
      values: fileSupportExtension,
      msg: objMsgErrorFile.typeFile,
      checkFuc: validateCheckFileType,
    },

    {
      values: valueSize,
      msg: objMsgErrorFile.fileSize,
      checkFuc: validateCheckSize,
    },
  ];
};
