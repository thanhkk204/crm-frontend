import type { DateArg } from 'date-fns';
import { format } from 'date-fns';

export const formatDate = (
  date: DateArg<Date>,
  template: string = 'dd/MM/yyyy',
) => {
  return format(date, template);
};
