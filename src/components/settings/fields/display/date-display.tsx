import type { FieldDateMetadataSettings } from '@/types/record-fields/FieldMetadata';
import { useAuth } from '@/contexts/auth-provider';
import { DateFormat } from '@/types/localization';
import { formatDateString } from '@/utils/fields/format-date-string';
import { EllipsisDisplay } from './ellipsis-display';

type DateDisplayProps = {
  value: string | null | undefined;
  dateFieldSettings?: FieldDateMetadataSettings;
};

export const DateDisplay = ({ value, dateFieldSettings }: DateDisplayProps) => {
  const { workspaceMember } = useAuth();
  const dateFormat = ((workspaceMember?.dateFormat) ?? DateFormat.SYSTEM) as DateFormat;
  const timeZone = workspaceMember?.timeZone ?? '';

  const formattedDate = formatDateString({
    value,
    timeZone,
    dateFormat,
    dateFieldSettings,
  });

  return <EllipsisDisplay>{formattedDate}</EllipsisDisplay>;
};
