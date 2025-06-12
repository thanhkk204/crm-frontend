import type { FieldMetadataItem } from '@/types/graphql';
import { SelectField } from '@/components/custom-fields/select-field';
import { InputField } from '@/components/custom-fields/text-field/input-field';
import { SelectorWithIcon } from '@/components/ui/selector';
import { NUMBER_DATA_MODEL_SELECT_OPTIONS } from '@/constants/number-data-model-select-options';
import { numberFieldDefaultValueSchema } from '@/validations/number-field-default-value-schema';
import { IconDecimal, IconEye } from '@tabler/icons-react';
import { useMemo } from 'react';
import { z } from 'zod';
import SelectorDefaultBox from '../../default/selector-default-box';

// eslint-disable-next-line react-refresh/only-export-components
export const settingsDataModelFieldNumberFormSchema = z.object({
  settings: numberFieldDefaultValueSchema,
});

export type SettingsDataModelFieldNumberFormValues = z.infer<
  typeof settingsDataModelFieldNumberFormSchema
>;

type SettingsDataModelFieldNumberFormProps = {
  disabled?: boolean;
  fieldMetadataItem?: Pick<
    FieldMetadataItem,
    'icon' | 'label' | 'type' | 'defaultValue' | 'settings'
  >;
};

export const SettingsDataModelFieldNumberForm = ({
  disabled,
  fieldMetadataItem,
}: SettingsDataModelFieldNumberFormProps) => {
  console.warn('🚀 ~ disabled:', disabled);
  console.warn('🚀 ~ fieldMetadataItem:', fieldMetadataItem);
  const OPTIONS = useMemo(() => {
    return NUMBER_DATA_MODEL_SELECT_OPTIONS.map(option => ({
      ...option,
      label: option.label,
    }));
  }, []);
  return (
    <>
      <SelectorDefaultBox
        icon={<IconEye size={19} className="text-666666" />}
        title="Number type"
        description="Display as a plain number or a percentage"
      >
        <SelectField
          selected="number"
          classWapper="w-[150px]"
          options={OPTIONS}
          name="curreny"
          placeholder="Select"
          hiddenInput
          renderValue={(item) => {
            const Icon = (item as any)?.Icon;
            return <SelectorWithIcon className="text-333333" title={item?.label} icon={<>{Icon && <Icon size={16} />}</>} />;
          }}
        />
      </SelectorDefaultBox>

      <SelectorDefaultBox
        icon={<IconDecimal size={19} className="text-666666" />}
        title="Number of decimals"
        description="Choose the format used to display date value"
      >
        <InputField placeholder="0" classWapper="w-[150px]" type="number" min={0} />
      </SelectorDefaultBox>
    </>
  );
};
