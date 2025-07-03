import type { DateFormat, TimeFormat } from '@/types/localization';
import type { FieldDateMetadataSettings } from '@/types/record-fields/FieldMetadata';
import { FieldDateDisplayFormat } from '@/types/record-fields/FieldMetadata';
import { formatDateISOStringToCustomUnicodeFormat } from '../date/format-date-iso-string-to-custom-unicode-format';
import { formatDateISOStringToDateTime } from '../date/format-date-iso-string-to-date-time';
import { formatDateISOStringToRelativeDate } from '../date/format-date-iso-string-to-relative-date';

export const formatDateTimeString = ({
  value,
  timeZone,
  dateFormat,
  timeFormat,
  dateFieldSettings,
}: {
  timeZone: string;
  dateFormat: DateFormat;
  timeFormat: TimeFormat;
  value?: string | null;
  dateFieldSettings?: FieldDateMetadataSettings;
}) => {
  if (!value) {
    return '';
  }

  switch (dateFieldSettings?.displayFormat) {
    case FieldDateDisplayFormat.RELATIVE:
      return formatDateISOStringToRelativeDate(value);
    case FieldDateDisplayFormat.USER_SETTINGS:
      return formatDateISOStringToDateTime(
        value,
        timeZone,
        dateFormat,
        timeFormat,
      );
    case FieldDateDisplayFormat.CUSTOM:
      return formatDateISOStringToCustomUnicodeFormat(
        value,
        timeZone,
        dateFieldSettings.customUnicodeDateFormat,
      );
    default:
      return formatDateISOStringToDateTime(
        value,
        timeZone,
        dateFormat,
        timeFormat,
      );
  }
};
