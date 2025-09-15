'use client';

import type { WorkspaceMemberUpdateInput } from '@/generated/graphql';
import type { uploadPayload } from '@/types/default';
import { useUpdateOneRecordMutation } from '@/hooks/object-record/use-update-one-record-mutation';
import { CoreObjectNameSingular } from '@/types/graphql';
import { useMutation } from '@apollo/client';
import { useRouter } from 'next/navigation';
import { useCallback } from 'react';
import { toast } from 'sonner';

export const useMutationMember = (hiddenToast?: boolean) => {
  const router = useRouter();
  const { updateOneRecordMutation } = useUpdateOneRecordMutation({
    objectNameSingular: CoreObjectNameSingular.WorkspaceMember,
  });
  const [updateOnMember, { loading, ...state }] = useMutation(
    updateOneRecordMutation,
  );
  const handleUpdateMember = useCallback(
    async (memberId?: string, obj?: WorkspaceMemberUpdateInput) => {
      if (!loading) {
        return await updateOnMember({
          variables: {
            idToUpdate: memberId,
            input: obj,
          } as uploadPayload<WorkspaceMemberUpdateInput>,
          onCompleted: () => {
            !hiddenToast && toast.success('Cập nhật member thành công');
            router.refresh();
          },
        });
      }
      return undefined;
    },
    [updateOnMember, hiddenToast, loading, router],
  );
  return { handleUpdateMember, loading, ...state };
};
