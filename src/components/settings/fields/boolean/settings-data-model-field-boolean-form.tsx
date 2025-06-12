import type { FieldMetadataItem } from '@/types/graphql';
import { SelectField } from '@/components/custom-fields/select-field';
import { SelectorWithIcon } from '@/components/ui/selector';
import { BOOLEAN_DATA_MODEL_SELECT_OPTIONS } from '@/constants/boolean-data-model-select-options';
import { IconCheck } from '@tabler/icons-react';
import { useMemo } from 'react';
import { z } from 'zod';
import SelectorDefaultBox from '../../default/selector-default-box';

// eslint-disable-next-line react-refresh/only-export-components
export const settingsDataModelFieldBooleanFormSchema = z.object({
  defaultValue: z.boolean(),
});

export type SettingsDataModelFieldBooleanFormValues = z.infer<
  typeof settingsDataModelFieldBooleanFormSchema
>;

type SettingsDataModelFieldBooleanFormProps = {
  fieldMetadataItem?: Pick<FieldMetadataItem, 'defaultValue'>;
};

export const SettingsDataModelFieldBooleanForm = ({
  fieldMetadataItem,
}: SettingsDataModelFieldBooleanFormProps) => {
  console.warn('🚀 ~ fieldMetadataItem:', fieldMetadataItem);
  const options = useMemo(() => BOOLEAN_DATA_MODEL_SELECT_OPTIONS.map(option => ({
    ...option,
    label: option.label,
  })), []);
  return (
    <SelectorDefaultBox
      icon={<IconCheck size={19} className="text-666666" />}
      title="Default Value"
      description="Select the default value for this boolean field"
    >
      <SelectField
        hiddenInput
        selected={true}
        classWapper="w-[150px]"
        options={options}
        name="curreny"
        placeholder="Select"
        renderValue={(item) => {
          const Icon = (item as any)?.Icon;
          return <SelectorWithIcon className="text-333333" title={item?.label} icon={<>{Icon && <Icon size={16} />}</>} />;
        }}
      />
    </SelectorDefaultBox>
  );
};
