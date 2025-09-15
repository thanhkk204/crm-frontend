'use client';
import { useRouter } from 'next/navigation';
import { useCallback } from 'react';
import { useUploadWorkspaceLogoMutation } from '@/generated/graphql';

export const useUploadWorkspace = () => {
  const router = useRouter();
  const [uploadPicture, { loading: isUploading }]
    = useUploadWorkspaceLogoMutation();
  const loading = isUploading;

  const handleUploadPicture = useCallback(
    async (file?: File) => {
      if (isUploading) {
        return;
      }
      await uploadPicture({
        variables: {
          file,
        },
      });
      router.refresh();
    },
    [isUploading, uploadPicture, router],
  );

  return {
    handleUploadPicture,
    loading,
  };
};
