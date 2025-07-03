import type { DateFormat } from '@/types/localization';
import type { FieldDateMetadataSettings } from '@/types/record-fields/FieldMetadata';
import { FieldDateDisplayFormat } from '@/types/record-fields/FieldMetadata';
import { formatDateISOStringToCustomUnicodeFormat } from '../date/format-date-iso-string-to-custom-unicode-format';
import { formatDateISOStringToDate } from '../date/format-date-iso-string-to-date';
import { formatDateISOStringToRelativeDate } from '../date/format-date-iso-string-to-relative-date';
import { isDefined } from '../isDefined';

export const formatDateString = ({
  value,
  timeZone,
  dateFormat,
  dateFieldSettings,
}: {
  timeZone: string;
  dateFormat: DateFormat;
  value?: string | null;
  dateFieldSettings?: FieldDateMetadataSettings;
}): string => {
  if (!isDefined(value)) {
    return '';
  }

  switch (dateFieldSettings?.displayFormat) {
    case FieldDateDisplayFormat.RELATIVE:
      return formatDateISOStringToRelativeDate(value);
    case FieldDateDisplayFormat.USER_SETTINGS:
      return formatDateISOStringToDate(value, timeZone, dateFormat);
    case FieldDateDisplayFormat.CUSTOM:
      return formatDateISOStringToCustomUnicodeFormat(
        value,
        timeZone,
        dateFieldSettings.customUnicodeDateFormat,
      );
    default:
      return formatDateISOStringToDate(value, timeZone, dateFormat);
  }
};
