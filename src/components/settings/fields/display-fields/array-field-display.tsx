import { useFieldObjectSettingProvider } from '@/contexts/field-object-setting-provider';
import { ArrayDisplay } from '../display/array-display';

export const ArrayFieldDisplay = () => {
  const { fieldDefinition: { defaultValue } } = useFieldObjectSettingProvider();

  if (!Array.isArray(defaultValue)) {
    return <></>;
  }

  return <ArrayDisplay value={defaultValue} />;
};
