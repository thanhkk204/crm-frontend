'use client';

import type { BlocklistItem } from '@/types/graphql';
import type { BaseMutationOptions } from '@apollo/client';
import { useAuth } from '@/contexts/auth-provider';
import { useCreateOneRecordMutation } from '@/hooks/object-record/use-create-one-record-mutation';
import { CoreObjectNameSingular } from '@/types/graphql';
import { useMutation } from '@apollo/client';
import { useCallback } from 'react';
import { v4 } from 'uuid';

export const useCreateBlockListAccounts = () => {
  const { workspaceMember } = useAuth();
  const { createOneRecordMutation } = useCreateOneRecordMutation({
    objectNameSingular: CoreObjectNameSingular.Blocklist,
  });
  const [createOnMutation, { loading, ...state }] = useMutation<BlocklistItem>(
    createOneRecordMutation,
  );

  const handleCreateBlockList = useCallback(
    (
      obj?: Partial<BlocklistItem>,
      onCompleted?: (
        data: BlocklistItem,
        clientOptions?: BaseMutationOptions,
      ) => void,
    ) => {
      if (!loading) {
        createOnMutation({
          variables: {
            input: {
              ...(obj ?? {}),
              id: obj?.id ?? v4(),
              workspaceMemberId: obj?.workspaceMemberId ?? workspaceMember?.id,
            } as BlocklistItem,
          },
          onCompleted,
        });
      }
    },
    [loading, createOnMutation, workspaceMember],
  );
  return { handleCreateBlockList, loading, ...state };
};
