import { useFieldObjectSettingProvider } from '@/contexts/field-object-setting-provider';
import TextDisplay from '../display/text-display';

export const UuidFieldDisplay = () => {
  const { fieldDefinition: { defaultValue } } = useFieldObjectSettingProvider();

  return <TextDisplay text={defaultValue} />;
};
