import type { CoreObjectNameSingular } from '@/types/graphql';
import { useUpdateOneRecordMutation } from '@/hooks/object-record/use-update-one-record-mutation';
import { useMutation } from '@apollo/client';
import { useCallback } from 'react';

type IUseUpdateDefaultPayload = {
  objectNameSingular: CoreObjectNameSingular;
};

export const useUpdateDefault = <Payload>({ objectNameSingular }: IUseUpdateDefaultPayload) => {
  const { updateOneRecordMutation } = useUpdateOneRecordMutation({
    objectNameSingular,
  });
  const [updateRecord, { loading, ...state }] = useMutation(updateOneRecordMutation);

  const handleUpdateRecord = useCallback((id: string, object: Partial<Omit<Payload, 'id'>>) => {
    if (!loading) {
      return updateRecord({
        variables: {
          idToUpdate: id,
          input: object,
        },
      });
    }
    return Promise.resolve(null);
  }, [updateRecord, loading]);

  return {
    handleUpdateRecord,
    loading,
    ...state,
  };
};
