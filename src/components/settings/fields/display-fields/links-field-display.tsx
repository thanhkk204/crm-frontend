import { useFieldObjectSettingProvider } from '@/contexts/field-object-setting-provider';
import { LinksDisplay } from '../display/links-display';

export const LinksFieldDisplay = () => {
  const { fieldDefinition: { defaultValue } } = useFieldObjectSettingProvider();

  return <LinksDisplay value={defaultValue} />;
};
