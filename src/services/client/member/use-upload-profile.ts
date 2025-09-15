'use client';
import { useCallback } from 'react';
import { useUploadProfilePictureMutation } from '@/generated/graphql';
import { useMutationMember } from '@/services/client/member/use-mutation-member';

export const useUploadProfile = (id?: string) => {
  const [uploadPicture, { loading: isUploading }]
    = useUploadProfilePictureMutation();
  const { handleUpdateMember, loading: loadingMember }
    = useMutationMember(true);
  const loading = isUploading || loadingMember;

  const handleUploadPicture = useCallback(
    async (file?: File) => {
      if (isUploading) {
        return;
      }
      const result = await uploadPicture({
        variables: {
          file,
        },
      });
      const avatarUrl = result?.data?.uploadProfilePicture?.path;
      await handleUpdateMember(id, { avatarUrl });
    },
    [handleUpdateMember, isUploading, id, uploadPicture],
  );

  return {
    handleUploadPicture,
    loading,
  };
};
