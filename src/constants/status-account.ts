import { SyncStatus } from '@/types/graphql';

export const objectStatucAccount = {
  [SyncStatus.FAILED]: {
    type: '',
    title: '',
  },
  [SyncStatus.SYNCED]: {
    type: '',
    title: '',
  },

  [SyncStatus.NOT_SYNCED]: {
    type: 'brown',
    title: 'Not synced',
  },

  [SyncStatus.IMPORTING]: {
    type: '',
    title: 'Importing',
  },

};
