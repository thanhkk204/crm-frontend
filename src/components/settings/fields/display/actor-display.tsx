import type { FieldActorValue } from '@/utils/compute-optimistic-create-record-base-record-input';
import {
  IconApi,
  IconCalendar,
  IconCsv,
  IconMail,
  IconRobot,
  IconSettingsAutomation,
  IconWebhook,
} from '@tabler/icons-react';
import { useMemo } from 'react';
import {
  IconEmail,
  IconGoogleCalendar,
  IconMicrosoft,
} from '@/components/icons';
import AvatarChip from '@/components/ui/avatar-chip';
import { ConnectedAccountProvider } from '@/utils/compute-optimistic-create-record-base-record-input';

type ActorDisplayProps = Partial<FieldActorValue> & {
  avatarUrl?: string | null;
};

const PROVIDORS_ICON_MAPPING = {
  EMAIL: {
    [ConnectedAccountProvider.MICROSOFT]: IconMicrosoft,
    [ConnectedAccountProvider.GOOGLE]: IconEmail,
    default: IconMail,
  },
  CALENDAR: {
    [ConnectedAccountProvider.MICROSOFT]: IconMicrosoft,
    [ConnectedAccountProvider.GOOGLE]: IconGoogleCalendar,
    default: IconCalendar,
  },
};

export const ActorDisplay = ({
  name,
  source,
  workspaceMemberId,
  avatarUrl,
  context,
}: ActorDisplayProps) => {
  const LeftIcon = useMemo(() => {
    switch (source) {
      case 'API':
        return IconApi;
      case 'IMPORT':
        return IconCsv;
      case 'EMAIL':
        return PROVIDORS_ICON_MAPPING.EMAIL[context?.provider ?? 'default'];
      case 'CALENDAR':
        return PROVIDORS_ICON_MAPPING.CALENDAR[context?.provider ?? 'default'];
      case 'SYSTEM':
        return IconRobot;
      case 'WORKFLOW':
        return IconSettingsAutomation;
      case 'WEBHOOK':
        return IconWebhook;
      default:
        return undefined;
    }
  }, [source, context?.provider]);

  const isIconInverted
    = source === 'API' || source === 'IMPORT' || source === 'SYSTEM';

  return (
    <AvatarChip
      placeholderColorSeed={workspaceMemberId ?? undefined}
      name={name ?? ''}
      avatarType={workspaceMemberId ? 'rounded' : 'squared'}
      LeftIcon={LeftIcon as any}
      avatarUrl={avatarUrl ?? undefined}
      isIconInverted={isIconInverted}
    />
  );
};
