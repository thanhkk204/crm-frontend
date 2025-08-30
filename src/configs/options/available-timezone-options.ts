import { getTimezoneOffset } from 'date-fns-tz';
import { AVAILABLE_TIME_ZONE_OPTIONS_BY_LABEL } from './experience';

export const AVAILABLE_TIMEZONE_OPTIONS = Object.values(
  AVAILABLE_TIME_ZONE_OPTIONS_BY_LABEL,
).sort((optionA, optionB) => {
  const difference
    = getTimezoneOffset(String(optionA.value))
      - getTimezoneOffset(String(optionB.value));

  return difference === 0
    ? optionA.label.localeCompare(optionB.label)
    : difference;
});
