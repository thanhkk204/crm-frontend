import type { FieldMetadataItem } from '@/types/graphql';
import { SelectField } from '@/components/custom-fields/select-field';
import { TEXT_DATA_MODEL_SELECT_OPTIONS } from '@/constants/text-data-model-select-options';
import { useFormFieldsProvider } from '@/contexts/form-fields-provider';
import { IconTextWrap } from '@tabler/icons-react';
import { useMemo } from 'react';
import { z } from 'zod';
import SelectorDefaultBox from '../../default/selector-default-box';

type SettingsDataModelFieldTextFormProps = {
  disabled?: boolean;
  fieldMetadataItem?: Pick<
    FieldMetadataItem,
    'icon' | 'label' | 'type' | 'defaultValue' | 'settings'
  >;
};

// eslint-disable-next-line react-refresh/only-export-components
export const textFieldDefaultValueSchema = z.object({
  displayedMaxRows: z.number().nullable(),
});

// eslint-disable-next-line react-refresh/only-export-components
export const settingsDataModelFieldtextFormSchema = z.object({
  settings: textFieldDefaultValueSchema,
});

export type SettingsDataModelFieldTextFormValues = z.infer<
  typeof settingsDataModelFieldtextFormSchema
>;

export const SettingsDataModelFieldTextForm = ({
  disabled,
  fieldMetadataItem,
}: SettingsDataModelFieldTextFormProps) => {
  console.warn('🚀 ~ fieldMetadataItem:', fieldMetadataItem);
  const { formik } = useFormFieldsProvider();
  const OPTIONS = useMemo(() => {
    return TEXT_DATA_MODEL_SELECT_OPTIONS.map(option => ({
      ...option,
      label: option.label,
    }));
  }, []);

  return (
    <SelectorDefaultBox
      icon={<IconTextWrap size={19} className="rotate-[-4deg] text-666666" />}
      title="Wrap on record pages"
      description="Display text on multiple lines"
    >
      <SelectField
        disabled={disabled}
        selected={0}
        classWapper="w-[150px]"
        options={OPTIONS}
        name="settings.displayedMaxRows"
        placeholder="Select"
        hiddenInput
        formik={formik}
      />
    </SelectorDefaultBox>

  );
};
