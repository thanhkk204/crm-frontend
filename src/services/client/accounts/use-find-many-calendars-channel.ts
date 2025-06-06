'use client';
import type { CalendarChannel, ConnectedAccount } from '@/types/graphql';
import { useFindManyRecords } from '@/hooks/object-record/use-find-many-records';
import { CoreObjectNameSingular } from '@/types/graphql';
import { useProviderAccounts } from './use-provider-accounts';

export const useFindManyCalendarsChannel = () => {
  const { data } = useProviderAccounts();
  const accounts = data?.connectedAccounts?.edges || [];
  return useFindManyRecords<
    CalendarChannel & {
      connectedAccount: ConnectedAccount;
    }
  >({
    objectNameSingular: CoreObjectNameSingular.CalendarChannel,
    filter: {
      connectedAccountId: {
        in: accounts.map(account => (account?.node?.id)),
      },
    },
    skip: !accounts.length,
  });
};
