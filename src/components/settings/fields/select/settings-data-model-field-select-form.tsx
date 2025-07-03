import type { FieldMetadataItemOption } from '@/types/graphql';
import HoverItem from '@/components/ui/hover-item';
import { SelectorWrapper } from '@/components/ui/selector';
import { useFormFieldsProvider } from '@/contexts/form-fields-provider';
import { generateNewSelectOption } from '@/utils/fields/generate-new-select-option';
import { isFieldMultiSelect } from '@/utils/fields/guards/is-field-multi-select';
import { applySimpleQuotesToString } from '@/utils/string/applySimpleQuotesToString';
import { IconPlus } from '@tabler/icons-react';
import { useCallback } from 'react';
import SettingsDataModelFieldSelectFormItem from './settings-data-model-field-select-form-item';

const SettingsDataModelFieldSelectForm = () => {
  const { fieldMetadataItem, formik } = useFormFieldsProvider();

  const handleAddOption = useCallback(() => {
    const options = fieldMetadataItem?.options ?? [];
    const option = generateNewSelectOption(options);
    options.push(option);
    formik?.setFieldValue('options', options);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fieldMetadataItem]);

  const handleRemoveOption = useCallback((option: FieldMetadataItemOption) => {
    const options = fieldMetadataItem?.options ?? [];
    const newOptions = options?.filter(opt => opt?.id !== option?.id);
    formik?.setFieldValue('options', newOptions);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fieldMetadataItem]);

  const handleSetDefault = useCallback((option: FieldMetadataItemOption) => {
    const value = applySimpleQuotesToString(option?.value);

    if (isFieldMultiSelect({ type: fieldMetadataItem?.type as any })) {
      let newValue = [];
      const defaultValue = (formik?.values?.defaultValue ?? []) as string[];
      const isExis = defaultValue?.includes(value);
      if (!isExis) {
        newValue = [...defaultValue, value];
      } else {
        newValue = defaultValue?.filter(item => item !== value);
      }
      formik?.setFieldValue('defaultValue', newValue);
    } else {
      const isRemove = value === formik?.values?.defaultValue;
      formik?.setFieldValue('defaultValue', isRemove ? null : value);
    }

  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fieldMetadataItem, formik?.values?.defaultValue]);

  const handleChangeValue = useCallback((value: string, option: FieldMetadataItemOption) => {
    const options = fieldMetadataItem?.options ?? [];
    const index = options?.findIndex(opt => opt?.id === option?.id);
    options[index] = { ...option, label: value };
    formik?.setFieldValue('options', options);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fieldMetadataItem?.options]);

  return (
    <>
      <SelectorWrapper resetFlex className="space-y-4 w-full">
        {fieldMetadataItem?.options?.map((option) => {
          return (
            <SettingsDataModelFieldSelectFormItem
              option={option}
              key={option?.id}
              defaultValue={formik?.values?.defaultValue}
              handleRemove={handleRemoveOption}
              handleSetDefault={handleSetDefault}
              onValueChange={value => handleChangeValue(value, option)}
            />
          );
        })}
      </SelectorWrapper>
      <SelectorWrapper className="p-1">
        <HoverItem
          className="p-1 text-sm w-full rounded flex items-center justify-center"
          onClick={handleAddOption}
        >
          <IconPlus size={16} />
          Add option
        </HoverItem>
      </SelectorWrapper>
    </>
  );
};

export default SettingsDataModelFieldSelectForm;
