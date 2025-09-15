import type { View } from '@/generated/graphql';
import { useUpdateOneRecordMutation } from '@/hooks/object-record/use-update-one-record-mutation';
import { CoreObjectNameSingular } from '@/types/graphql';
import { useMutation } from '@apollo/client';
import { useCallback } from 'react';

export const useUpdateView = () => {
  const { updateOneRecordMutation } = useUpdateOneRecordMutation({
    objectNameSingular: CoreObjectNameSingular.View,
  });
  const [updateRecord, { loading, ...state }] = useMutation(
    updateOneRecordMutation,
  );

  const handleUpdateRecord = useCallback(
    (id: string, object: Partial<Omit<View, 'id'>>) => {
      if (!loading) {
        updateRecord({
          variables: {
            idToUpdate: id,
            input: object,
          },
        });
      }
    },
    [updateRecord, loading],
  );

  return {
    handleUpdateRecord,
    loading,
    ...state,
  };
};
