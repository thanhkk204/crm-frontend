import { useFieldObjectSettingProvider } from '@/contexts/field-object-setting-provider';
import { EmailsDisplay } from '../display/emails-display';

export const EmailsFieldDisplay = () => {
  const { fieldDefinition: { defaultValue } } = useFieldObjectSettingProvider();

  return <EmailsDisplay value={defaultValue} />;
};
