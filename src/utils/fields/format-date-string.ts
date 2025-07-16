import type { DateFormat } from '@/types/localization';
import type { FieldDateMetadataSettings } from '@/types/record-fields/FieldMetadata';
import type { Locale } from 'date-fns';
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
  localeCatalog,
}: {
  timeZone: string;
  dateFormat: DateFormat;
  value?: string | null;
  dateFieldSettings?: FieldDateMetadataSettings;
  localeCatalog: Locale;
}): string => {
  if (!isDefined(value)) {
    return '';
  }

  switch (dateFieldSettings?.displayFormat) {
    case FieldDateDisplayFormat.RELATIVE:
      return formatDateISOStringToRelativeDate({
        isoDate: value,
        isDayMaximumPrecision: true,
        localeCatalog,
      });
    case FieldDateDisplayFormat.USER_SETTINGS:
      return formatDateISOStringToDate({
        date: value,
        timeZone,
        dateFormat,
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
      return formatDateISOStringToDate({
        date: value,
        timeZone,
        dateFormat,
        localeCatalog,
      });
  }
};
