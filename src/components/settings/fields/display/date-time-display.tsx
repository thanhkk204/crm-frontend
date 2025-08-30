'use client';
import type { FieldDateMetadataSettings } from '@/types/record-fields/FieldMetadata';
import { useAuth } from '@/contexts/auth-provider';
import { useLocaleCatalog } from '@/hooks/fields/use-locale-catalog';
import { DateFormat, TimeFormat } from '@/types/localization';
import { formatDateTimeString } from '@/utils/fields/format-date-time-string';
import { EllipsisDisplay } from './ellipsis-display';

type DateTimeDisplayProps = {
  value: string | null | undefined;
  dateFieldSettings?: FieldDateMetadataSettings;
};

export const DateTimeDisplay = ({
  value,
  dateFieldSettings,
}: DateTimeDisplayProps) => {
  const { workspaceMember } = useAuth();
  const dateFormat = (workspaceMember?.dateFormat
    ?? DateFormat.SYSTEM) as DateFormat;
  const timeZone = workspaceMember?.timeZone ?? '';
  const timeFormat = (workspaceMember?.timeFormat
    ?? TimeFormat.SYSTEM) as TimeFormat;
  const { localeCatalog } = useLocaleCatalog();

  const formattedDate = formatDateTimeString({
    value,
    timeZone,
    dateFormat,
    timeFormat,
    dateFieldSettings,
    localeCatalog,
  });

  return <EllipsisDisplay>{formattedDate}</EllipsisDisplay>;
};
