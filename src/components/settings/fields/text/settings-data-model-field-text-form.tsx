import SelectScrollDataModelText from '@/components/selects-scroll/select-scroll-data-model-text';
import { useFormFieldsProvider } from '@/contexts/form-fields-provider';
import { IconTextWrap } from '@tabler/icons-react';
import { z } from 'zod';
import SelectorDefaultBox from '../../default/selector-default-box';

type SettingsDataModelFieldTextFormProps = {
  disabled?: boolean;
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
}: SettingsDataModelFieldTextFormProps) => {
  const { formik } = useFormFieldsProvider();

  return (
    <SelectorDefaultBox
      icon={<IconTextWrap size={19} className="rotate-[-4deg] text-666666" />}
      title="Wrap on record pages"
      description="Display text on multiple lines"
    >
      <SelectScrollDataModelText
        disabled={disabled}
        classWapper="w-[150px]"
        formik={formik}
      />
    </SelectorDefaultBox>
  );
};
