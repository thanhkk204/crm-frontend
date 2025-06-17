import { useFieldObjectSettingProvider } from '@/contexts/field-object-setting-provider';
import { DateDisplay } from '../display/date-display';

export const DateFieldDisplay = () => {
  const { fieldDefinition: { defaultValue, metadata } } = useFieldObjectSettingProvider();

  return (
    <DateDisplay value={defaultValue} dateFieldSettings={metadata?.settings} />
  );
};
