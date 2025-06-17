import { useFieldObjectSettingProvider } from '@/contexts/field-object-setting-provider';
import { BooleanDisplay } from '../display/boolean-display';

export const BooleanFieldDisplay = () => {
  const { fieldDefinition: { defaultValue } } = useFieldObjectSettingProvider();

  return <BooleanDisplay value={defaultValue} />;
};
