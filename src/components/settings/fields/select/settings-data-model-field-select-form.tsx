import HoverItem from '@/components/ui/hover-item';
import { SelectorWrapper } from '@/components/ui/selector';
import { useFormFieldsProvider } from '@/contexts/form-fields-provider';
import { IconPlus } from '@tabler/icons-react';
import SettingsDataModelFieldSelectFormItem from './settings-data-model-field-select-form-item';

const SettingsDataModelFieldSelectForm = () => {
  const { fieldMetadataItem } = useFormFieldsProvider();
  return (
    <>
      <SelectorWrapper resetFlex className="space-y-4 w-full">
        {fieldMetadataItem?.options?.map((option) => {
          return <SettingsDataModelFieldSelectFormItem option={option} key={option?.id} />;
        })}
      </SelectorWrapper>
      <SelectorWrapper className="p-1">
        <HoverItem className="p-1 text-sm w-full rounded flex items-center justify-center">
          <IconPlus size={16} />
          Add option
        </HoverItem>
      </SelectorWrapper>
    </>
  );
};

export default SettingsDataModelFieldSelectForm;
