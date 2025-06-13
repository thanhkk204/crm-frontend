import { useFieldObjectSettingProvider } from '@/contexts/field-object-setting-provider';
import { isNonEmptyString } from '@sniptt/guards';
import TextDisplay from '../display/text-display';

export const FullNameFieldDisplay = () => {
  const { fieldDefinition: { defaultValue } } = useFieldObjectSettingProvider();

  const content = [defaultValue?.firstName, defaultValue?.lastName]
    .filter(isNonEmptyString)
    .join(' ');

  return <TextDisplay text={content} />;
};
