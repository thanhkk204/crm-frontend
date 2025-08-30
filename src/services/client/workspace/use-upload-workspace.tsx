'use client';
import { useUploadWorkspaceLogoMutation } from '@/generated/graphql';
import { useRouter } from 'next/navigation';
import { useCallback } from 'react';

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
