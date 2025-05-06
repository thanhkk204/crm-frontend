'use client';
import type { TFileListProps } from '@/types/fields';
import { useCallback } from 'react';

export const useFileList = () => {
  const convertFileList = useCallback((files: TFileListProps[]) => {
    const newDataTransfer = new DataTransfer();
    if (!files.length) {
      return newDataTransfer?.files;
    }
    for (const file of files) {
      const currentFile = file?.originFileObj;
      if (!currentFile) {
        continue;
      }
      newDataTransfer.items.add(currentFile);
    }
    return newDataTransfer.files;
  }, []);

  const convertFileListForm = useCallback(() => {}, []);

  return {
    convertFileList,
    convertFileListForm,
  };
};
