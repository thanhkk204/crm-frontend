import type { Locale } from 'date-fns';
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
  localeCatalog,
}: {
  timeZone: string;
  dateFormat: DateFormat;
  timeFormat: TimeFormat;
  value?: string | null;
  dateFieldSettings?: FieldDateMetadataSettings;
  localeCatalog: Locale;
}) => {
  if (!value) {
    return '';
  }

  switch (dateFieldSettings?.displayFormat) {
    case FieldDateDisplayFormat.RELATIVE:
      return formatDateISOStringToRelativeDate({
        isoDate: value,
        localeCatalog,
      });
    case FieldDateDisplayFormat.USER_SETTINGS:
      return formatDateISOStringToDateTime({
        date: value,
        timeZone,
        dateFormat,
        timeFormat,
        localeCatalog,
      });
    case FieldDateDisplayFormat.CUSTOM:
      return formatDateISOStringToCustomUnicodeFormat({
        date: value,
        timeZone,
        dateFormat: dateFieldSettings.customUnicodeDateFormat,
        localeCatalog,
      });
    default:
      return formatDateISOStringToDateTime({
        date: value,
        timeZone,
        dateFormat,
        timeFormat,
        localeCatalog,
      });
  }
};
