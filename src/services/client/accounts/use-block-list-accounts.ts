'use client';
import type { BlocklistItem } from '@/types/graphql';
import { useAuth } from '@/contexts/auth-provider';
import { useFindManyRecords } from '@/hooks/object-record/use-find-many-records';
import { CoreObjectNameSingular } from '@/types/graphql';
import { isDefined } from '@/utils/isDefined';

export const useBlockListAccounts = () => {
  const { workspaceMember } = useAuth();
  const currentWorkspaceMemberId = workspaceMember?.id;
  return useFindManyRecords<BlocklistItem>({
    objectNameSingular: CoreObjectNameSingular.Blocklist,
    filter: {
      workspaceMemberId: {
        in: [currentWorkspaceMemberId],
      },
    },
    skip: !isDefined(currentWorkspaceMemberId),
  });
};
