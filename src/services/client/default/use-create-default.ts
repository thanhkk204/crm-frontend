import type { BlocklistItem, CoreObjectNameSingular } from '@/types/graphql';
import type { BaseMutationOptions } from '@apollo/client';
import { useCreateOneRecordMutation } from '@/hooks/object-record/use-create-one-record-mutation';
import { useMutation } from '@apollo/client';
import { useCallback } from 'react';
import { v4 } from 'uuid';

type IUseCreateDefaultPayload = {
  objectNameSingular: CoreObjectNameSingular;
};

export const useCreateDefault = <Payload>({
  objectNameSingular,
}: IUseCreateDefaultPayload) => {
  const { createOneRecordMutation } = useCreateOneRecordMutation({
    objectNameSingular,
  });
  const [createRecord, { loading, ...state }] = useMutation(
    createOneRecordMutation,
  );

  const handleCreateRecord = useCallback(
    (
      obj?: Partial<Payload>,
      onCompleted?: (
        data: Payload,
        clientOptions?: BaseMutationOptions,
      ) => void,
    ) => {
      if (!loading) {
        createRecord({
          variables: {
            input: {
              ...(obj ?? {}),
              id: (obj as any)?.id ?? v4(),
            } as BlocklistItem,
          },
          onCompleted,
        });
      }
    },
    [createRecord, loading],
  );

  return {
    handleCreateRecord,
    loading,
    ...state,
  };
};
