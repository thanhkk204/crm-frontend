import type { CoreObjectNameSingular } from '@/types/graphql';
import type { BaseMutationOptions } from '@apollo/client';
import { useDeleteOneRecordMutation } from '@/hooks/object-record/use-delete-one-record-mutation';
import { useMutation } from '@apollo/client';
import { useCallback } from 'react';

type IUseDeleteDefaultPayload = {
  objectNameSingular: CoreObjectNameSingular;
};

export const useDeleteDefault = ({
  objectNameSingular,
}: IUseDeleteDefaultPayload) => {
  const { deleteOneRecordMutation } = useDeleteOneRecordMutation({
    objectNameSingular,
  });
  const [deleteOneRecord, { loading, ...state }] = useMutation(
    deleteOneRecordMutation,
  );
  const handleOneRecord = useCallback(
    async (
      id: string,
      onCompleted?: (data: any, clientOptions?: BaseMutationOptions) => void,
    ) => {
      if (!loading) {
        await deleteOneRecord({
          variables: {
            idToDelete: id,
          },
          onCompleted,
        });
      }
    },
    [loading, deleteOneRecord],
  );
  return { handleOneRecord, loading, ...state };
};
