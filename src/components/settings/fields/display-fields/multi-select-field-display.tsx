import { useFieldObjectSettingProvider } from '@/contexts/field-object-setting-provider';
import { MultiSelectDisplay } from '../display/multi-select-display';

export const MultiSelectFieldDisplay = () => {
  const { fieldDefinition: { defaultValue, metadata } } = useFieldObjectSettingProvider();

  const selectedOptions = defaultValue
    ? metadata.options?.filter((option: any) =>
      defaultValue.includes(option.value),
    )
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
