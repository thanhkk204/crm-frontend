'use client';
import type { TFileListProps } from '@/types/fields';
import type { IUseUploadField, IUseUploadFieldReturn } from '@/types/hooks/use-upload-field';
import { videoSupportExtension } from '@/configs/validate-file';
import { randomUUID } from '@/utils/clients/functions';
import { checkValidateFiles, sliceFile } from '@/utils/clients/validate-file';
import { useCallback, useEffect, useRef } from 'react';
import { toast } from 'sonner';

export const useUploadField = ({
  fileList,
  maxFile = 3,
  checkFileError,
  changeFile,
  isDisabled,
  handleRemove,
  handleAfterRemove,
}: IUseUploadField): IUseUploadFieldReturn => {
  const createdUrls = useRef<string[]>([]);

  // Helper để quản lý URL
  const manageUrl = useCallback((file: File) => {
    const url = URL.createObjectURL(file);
    createdUrls.current.push(url);
    return url;
  }, []);

  const cleanupUrls = useCallback(() => {
    createdUrls.current.forEach((url) => {
      URL.revokeObjectURL(url);
    });
    createdUrls.current = [];
  }, []);

  useEffect(() => {
    return () => {
      cleanupUrls(); // Cleanup khi unmount component
    };
  }, [cleanupUrls]);

  const validateFile = useCallback(
    async (files: FileList, input: HTMLInputElement) => {
      if (!files || !input) {
        return;
      }

      const newFileList: TFileListProps[] = [];
      let count = 0;
      let errorMessage = '';
      let isMaxFileReached = false;

      for (const file of Array.from(files)) {
        const currentFileCount = fileList?.length + newFileList.length + 1;

        // Kiểm tra số lượng file tối đa
        if (currentFileCount > maxFile) {
          isMaxFileReached = true;
          break;
        }

        const { countFile, isErrorFile, msgToast } = await checkValidateFiles({
          checkFileError,
          count,
          file,
          msg: errorMessage,
        });

        if (isErrorFile) {
          errorMessage = msgToast || errorMessage;
          count = countFile;
          continue; // Bỏ qua file không hợp lệ
        }

        const id = randomUUID();
        const typeFile = sliceFile(file?.type) || '';

        // Thêm file hợp lệ vào danh sách
        newFileList.push({
          id,
          url: manageUrl(file),
          isDel: true,
          originFileObj: file,
          isVideo: videoSupportExtension.includes(typeFile),
        });
      }

      // Reset input value để tránh trigger lại input
      input.value = '';

      // Cập nhật file mới nếu có
      if (newFileList.length > 0) {
        changeFile?.({
          fileList: newFileList,
        });
      }

      // Hiển thị thông báo lỗi nếu có
      if (errorMessage) {
        toast.error(
          count > 1 ? `Có ${count} file không đúng quy tắc` : errorMessage,
        );
      }

      // Thông báo số lượng file bị từ chối nếu đạt max file
      if (isMaxFileReached) {
        toast.error(`Số lượng file không được vượt quá ${maxFile}`);
      }
    },
    [checkFileError, changeFile, maxFile, fileList?.length, manageUrl],
  );

  const handleRemoveItem = useCallback(
    (id: TFileListProps['id']) => {
      if (isDisabled || !fileList) {
        return;
      }
      const newListFile = fileList?.filter((item) => {
        const isMatch = item?.id !== id;
        if (!isMatch) {
          URL.revokeObjectURL(item?.url); // Hủy URL khi xóa
          createdUrls.current = createdUrls.current.filter(
            url => url !== item?.url,
          );
        }
        return isMatch;
      });
      handleRemove?.({
        newListFile,
        originListFile: fileList,
      });
    },
    [isDisabled, fileList, handleRemove, createdUrls],
  );

  const handleAfterRemoveField = useCallback(
    (id: TFileListProps['id']) => {
      handleAfterRemove?.(id, () => handleRemoveItem(id));
    },
    [handleRemoveItem, handleAfterRemove],
  );

  return {
    validateFile,
    handleRemoveItem,
    handleAfterRemove: handleAfterRemoveField,
  };
};
