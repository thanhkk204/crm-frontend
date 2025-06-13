import { useFieldObjectSettingProvider } from '@/contexts/field-object-setting-provider';
import { DateTimeDisplay } from '../display/date-time-display';

export const DateTimeFieldDisplay = () => {
  const { fieldDefinition: { defaultValue, metadata } } = useFieldObjectSettingProvider();
  return (
    <DateTimeDisplay value={defaultValue} dateFieldSettings={metadata?.settings} />
  );
};
