import type { CalendarChannel, MessageChannel } from '@/generated/graphql';
import type { ConnectedAccountProvider } from '@/utils/compute-optimistic-create-record-base-record-input';

export type ConnectedAccount = {
  id: string;
  handle: string;
  provider: ConnectedAccountProvider;
  accessToken: string;
  refreshToken: string;
  accountOwnerId: string;
  lastSyncHistoryId: string;
  authFailedAt: Date | null;
  messageChannels: MessageChannel[];
  calendarChannels: CalendarChannel[];
  scopes: string[] | null;
  __typename: 'ConnectedAccount';
};
