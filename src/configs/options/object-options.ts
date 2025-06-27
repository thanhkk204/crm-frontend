import { RecordGroupSort } from '@/types/filter/record-group-sort';

export const OptionsRecordGroup = [
  {
    icon: 'IconHandMove',
    label: 'Manual',
    value: RecordGroupSort.Manual,
  },
  {
    icon: 'IconSortAZ',
    label: 'Alphabetical',
    value: RecordGroupSort.Alphabetical,
  },
  {
    icon: 'IconSortZA',
    label: 'Reverse Alphabetical',
    value: RecordGroupSort.ReverseAlphabetical,
  },
];
