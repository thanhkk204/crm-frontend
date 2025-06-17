import { useFieldObjectSettingProvider } from '@/contexts/field-object-setting-provider';
import { isDefined } from '@/utils/isDefined';
import { SelectDisplay } from '../display/select-display';

export const SelectFieldDisplay = () => {
  const { fieldDefinition } = useFieldObjectSettingProvider();

  const selectedOption = fieldDefinition?.metadata?.options?.find(
    option => option.value === fieldDefinition?.defaultValue,
  ) as any;

  if (!isDefined(selectedOption)) {
    return <></>;
  }

  return (
    <SelectDisplay color={selectedOption?.color} label={selectedOption?.label} />
  );
};
