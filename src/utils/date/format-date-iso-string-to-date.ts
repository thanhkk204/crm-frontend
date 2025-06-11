import type { DateFormat } from '@/types/localization';
import { formatInTimeZone } from 'date-fns-tz';

export const formatDateISOStringToDate = (
  date: string,
  timeZone: string,
  dateFormat: DateFormat,
) => {
  return formatInTimeZone(new Date(date), timeZone, dateFormat);
};
