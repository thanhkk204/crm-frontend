import type { FC } from 'react';
import type {
  CalendarChannel,
  CalendarChannelSyncStatus,
  MessageChannel,
  MessageChannelSyncStatus,
} from '@/types/graphql';
import BadgeStatus from '@/components/ui/badge-status';
import { objectStatucAccount } from '@/constants/status-account';
import { computeSyncStatus } from '@/helpers/accounts/compute-sync-status';

export type StatusAccountsProps = {
  messageChannels: MessageChannel[];
  calendarChannels: CalendarChannel[];
};

export const StatusAccounts: FC<StatusAccountsProps> = ({
  calendarChannels,
  messageChannels,
}) => {
  const messageChannelSyncStatus = messageChannels?.[0]
    ?.syncStatus as MessageChannelSyncStatus;
  const calendarChannelSyncStatus = calendarChannels?.[0]
    ?.syncStatus as CalendarChannelSyncStatus;

  const status = computeSyncStatus(
    messageChannelSyncStatus,
    calendarChannelSyncStatus,
  );
  const currentStatus = objectStatucAccount?.[status];
  return (
    <BadgeStatus color={currentStatus?.type as any}>
      {currentStatus?.title}
    </BadgeStatus>
  );
};
