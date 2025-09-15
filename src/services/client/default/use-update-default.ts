import type { BaseMutationOptions } from '@apollo/client';
import type { CoreObjectNameSingular } from '@/types/graphql';
import { useMutation } from '@apollo/client';
import { useCallback } from 'react';
import { useUpdateOneRecordMutation } from '@/hooks/object-record/use-update-one-record-mutation';

type IUseUpdateDefaultPayload = {
  objectNameSingular: CoreObjectNameSingular;
};

export const useUpdateDefault = <Payload>({
  objectNameSingular,
}: IUseUpdateDefaultPayload) => {
  const { updateOneRecordMutation } = useUpdateOneRecordMutation({
    objectNameSingular,
  });
  const [updateRecord, { loading, ...state }] = useMutation(
    updateOneRecordMutation,
  );

  const handleUpdateRecord = useCallback(
    (
      id: string,
      object: Partial<Omit<Payload, 'id'>>,
      onCompleted?: (data: any, clientOptions?: BaseMutationOptions) => void,
    ) => {
      if (!loading) {
        return updateRecord({
          variables: {
            idToUpdate: id,
            input: object,
          },
          onCompleted,
        });
      }
      return Promise.resolve(null);
    },
    [updateRecord, loading],
  );

  return {
    handleUpdateRecord,
    loading,
    ...state,
  };
};
