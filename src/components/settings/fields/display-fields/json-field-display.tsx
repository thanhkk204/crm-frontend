import { useFieldObjectSettingProvider } from '@/contexts/field-object-setting-provider';
import { isDefined } from '@/utils/isDefined';
import { JsonDisplay } from '../display/json-display';

export const JsonFieldDisplay = () => {
  const { fieldDefinition: { defaultValue } } = useFieldObjectSettingProvider();

  if (!isDefined(defaultValue)) {
    return <></>;
  }

  const value = JSON.stringify(defaultValue);

  return <JsonDisplay text={value} />;
};
