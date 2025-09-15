import type { CalendarChannelVisibility } from '@/generated/graphql';
import type { CalendarChannel } from '@/types/graphql';
import { useUpdateOneRecordMutation } from '@/hooks/object-record/use-update-one-record-mutation';
import { CoreObjectNameSingular } from '@/types/graphql';
import { useMutation } from '@apollo/client';
import { useCallback } from 'react';

export const useUpdateCalendarChannels = () => {
  const { updateOneRecordMutation } = useUpdateOneRecordMutation({
    objectNameSingular: CoreObjectNameSingular.CalendarChannel,
  });
  const [updateRecord, { loading, ...state }] = useMutation(
    updateOneRecordMutation,
  );

  const handleUpdateRecord = useCallback(
    (id: string, object: Partial<Omit<CalendarChannel, 'id'>>) => {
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
    (id: string, value: CalendarChannelVisibility) => {
      handleUpdateRecord(id, {
        visibility: value,
      });
    },
    [handleUpdateRecord],
  );

  const handleContactAutoCreationToggle = useCallback(
    (id: string, value: boolean) => {
      handleUpdateRecord(id, {
        isContactAutoCreationEnabled: value,
      });
    },
    [handleUpdateRecord],
  );

  return {
    handleUpdateRecord,
    handleVisibilityChange,
    handleContactAutoCreationToggle,
    loading,
    ...state,
  };
};
