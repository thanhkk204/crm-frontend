'use client';

import { useUpdateOneRecordMutation } from '@/hooks/object-record/use-update-one-record-mutation';
import { CoreObjectNameSingular } from '@/types/graphql';
import { useMutation } from '@apollo/client';

export const useMutationMember = () => {
  const { updateOneRecordMutation } = useUpdateOneRecordMutation({
    objectNameSingular: CoreObjectNameSingular.WorkspaceMember,
  });
  return useMutation(updateOneRecordMutation);
};
