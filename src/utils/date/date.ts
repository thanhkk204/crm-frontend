import type { DateArg } from 'date-fns';
import { format, isBefore } from 'date-fns';

export const formatDate = (
  date: DateArg<Date>,
  template: string = 'dd/MM/yyyy',
) => {
  return format(date, template);
};

export const isBeforeDate = (startDate: DateArg<Date>, endDate: DateArg<Date>) => {
  return isBefore(startDate, endDate);
};
