import type { MessageChannelVisibility } from '@/generated/graphql';
import type {
  MessageChannel,
  MessageChannelContactAutoCreationPolicy,
} from '@/types/graphql';
import { useMutation } from '@apollo/client';
import { useCallback } from 'react';
import { useUpdateOneRecordMutation } from '@/hooks/object-record/use-update-one-record-mutation';
import { CoreObjectNameSingular } from '@/types/graphql';

export const useUpdateMessageChannels = () => {
  const { updateOneRecordMutation } = useUpdateOneRecordMutation({
    objectNameSingular: CoreObjectNameSingular.MessageChannel,
  });
  const [updateRecord, { loading, ...state }] = useMutation(
    updateOneRecordMutation,
  );

  const handleUpdateRecord = useCallback(
    (id: string, object: Partial<Omit<MessageChannel, 'id'>>) => {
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

  const handleVisibilityChange = useCallback(
    (id: string, value: MessageChannelVisibility) => {
      handleUpdateRecord(id, {
        visibility: value,
      });
    },
    [handleUpdateRecord],
  );

  const handleContactAutoCreationChange = useCallback(
    (id: string, value: MessageChannelContactAutoCreationPolicy) => {
      handleUpdateRecord(id, {
        contactAutoCreationPolicy: value,
      });
    },
    [handleUpdateRecord],
  );

  const handleIsGroupEmailExcludedToggle = useCallback(
    (id: string, value: boolean) => {
      handleUpdateRecord(id, {
        excludeGroupEmails: value,
      });
    },
    [handleUpdateRecord],
  );

  const handleIsNonProfessionalEmailExcludedToggle = useCallback(
    (id: string, value: boolean) => {
      handleUpdateRecord(id, {
        excludeNonProfessionalEmails: value,
      });
    },
    [handleUpdateRecord],
  );

  return {
    handleUpdateRecord,
    handleVisibilityChange,
    handleContactAutoCreationChange,
    handleIsGroupEmailExcludedToggle,
    handleIsNonProfessionalEmailExcludedToggle,
    loading,
    ...state,
  };
};
