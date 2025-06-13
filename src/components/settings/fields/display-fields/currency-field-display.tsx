import { useFieldObjectSettingProvider } from '@/contexts/field-object-setting-provider';
import { CurrencyDisplay } from '../display/currency-display';

export const CurrencyFieldDisplay = () => {
  const { fieldDefinition: { defaultValue } } = useFieldObjectSettingProvider();
  return <CurrencyDisplay currencyValue={defaultValue} />;
};
