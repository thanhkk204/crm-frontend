import { useFieldObjectSettingProvider } from '@/contexts/field-object-setting-provider';
import { MultiSelectDisplay } from '../display/multi-select-display';

export const MultiSelectFieldDisplay = () => {
  const { fieldDefinition: { defaultValue, metadata } } = useFieldObjectSettingProvider();

  const selectedOptions = defaultValue
    ? defaultValue?.filter((option: any) => {
      return !!metadata?.options?.find((otp) => {
        return otp?.value === option;
      });
    })
    : [];

  if (!selectedOptions) {
    return null;
  }

  return (
    <MultiSelectDisplay
      values={defaultValue}
      options={metadata?.options ?? []}
    />
  );
};
