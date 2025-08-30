'use client';
import type { ObjectMetadataItem } from '@/types/graphql';
import { useAuth } from '@/contexts/auth-provider';
import { useObjectItemsProvider } from '@/contexts/object-items-provider';
import { useFindManyRecords } from '@/hooks/object-record/use-find-many-records';
import { CoreObjectNameSingular } from '@/types/graphql';
import { generateDepthOneRecordGqlFields } from '@/utils/generateDepthOneRecordGqlFields';

export const useProviderAccounts = () => {
  const { workspaceMember } = useAuth();
  const { handleFindObjItems } = useObjectItemsProvider();

  const objectMetadataItem = handleFindObjItems(
    CoreObjectNameSingular.ConnectedAccount,
  ) as ObjectMetadataItem;

  return useFindManyRecords({
    objectNameSingular: CoreObjectNameSingular.ConnectedAccount,
    filter: {
      accountOwnerId: {
        eq: workspaceMember?.id,
      },
    },
    recordGqlFields: generateDepthOneRecordGqlFields({ objectMetadataItem }),
  });
};
