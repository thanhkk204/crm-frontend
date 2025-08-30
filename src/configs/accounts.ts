import {
  CalendarChannelVisibility,
  MessageChannelVisibility,
} from '@/generated/graphql';
import { MessageChannelContactAutoCreationPolicy } from '@/types/graphql';

export const listVisibility = [
  {
    title: 'Everything',
    description: 'Subject, body and attachments will be shared with your team.',
    value: MessageChannelVisibility.SHARE_EVERYTHING,
  },

  {
    title: 'Subject and metadata',
    description: 'Subject and metadata will be shared with your team.',
    value: MessageChannelVisibility.SUBJECT,
  },

  {
    title: 'Metadata',
    description: 'Timestamp and participants will be shared with your team.',
    value: MessageChannelVisibility.METADATA,
  },
];

export const autoCreationOptions = [
  {
    title: 'Sent and Received',
    description: 'People I’ve sent emails to and received emails from.',
    value: MessageChannelContactAutoCreationPolicy.SENT_AND_RECEIVED,
  },

  {
    title: 'Sent',
    description: 'People I’ve sent emails to',
    value: MessageChannelContactAutoCreationPolicy.SENT,
  },

  {
    title: 'None',
    description: 'Don’t auto-create contacts.',
    value: MessageChannelContactAutoCreationPolicy.NONE,
  },
];

export const eventSettingsVisibilityOptions = [
  {
    title: 'Everything',
    description: `The whole event details will be shared with your team.`,
    value: CalendarChannelVisibility.SHARE_EVERYTHING,
  },
  {
    title: `Metadata`,
    description: `Only date & participants will be shared with your team.`,
    value: CalendarChannelVisibility.METADATA,
  },
];
