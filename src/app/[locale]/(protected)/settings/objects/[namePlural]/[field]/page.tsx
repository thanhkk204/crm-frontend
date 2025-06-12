'use client';

import { InputField } from '@/components/custom-fields/text-field/input-field';
import TextAreaField from '@/components/custom-fields/text-field/textarea-field';
import SettingsDataModelFieldSettingsFormCard from '@/components/settings/objects/settings-data-model-field-settings-form-card';
import { Button } from '@/components/shadcn-ui/button';
import HeadingForm from '@/components/ui/heading-form';
import { SelectorWrapperIcon } from '@/components/ui/selector';
import { useObjectItemsProvider } from '@/contexts/object-items-provider';
import { Icon24Hours, IconArchive } from '@tabler/icons-react';
import { useParams } from 'next/navigation';

const FieldObject = () => {
  const { namePlural, field } = useParams<{ namePlural: string; field: string }>();
  const { handleFindObjItems } = useObjectItemsProvider();
  const currentObjItem = handleFindObjItems(namePlural ?? '');
  const fieldMetadataItem = currentObjItem?.fields?.find(item => item?.name === field);
  return (
    <HeadingForm title={fieldMetadataItem?.label} classNameHeading="text-xl" classNameContent="space-y-5">
      <HeadingForm title="Icon and Name" description="The name and icon of this field" classNameContent="flex items-center gap-2 w-full">
        <SelectorWrapperIcon className="size-8 border">
          <Icon24Hours size={18} />
        </SelectorWrapperIcon>
        <InputField placeholder="Employees" className="h-8" classWapper="flex-1" value={fieldMetadataItem?.name ?? ''} onChange={() => {}} />
      </HeadingForm>
      <HeadingForm title="Values" description="The values of this field">
        <SettingsDataModelFieldSettingsFormCard fieldMetadataItem={fieldMetadataItem} objectMetadataItem={currentObjItem} />
        {/* <SelectorListWrapper>
          <SelectorWrapper resetFlex>
            <h2 className="text-sm font-medium text-[#cccccc] mb-3">Preview</h2>

            <SelectorWrapper className="p-2 space-y-2" resetFlex>
              <div className="flex justify-between items-center gap-1">
                <SelectorWithIcon icon={<IconMapping icon={fieldMetadataItem?.icon as any} size={18} />} title={fieldMetadataItem?.name} />

                <StatusObject isActive={currentObjItem?.isActive} isCustom={currentObjItem?.isCustom} />
              </div>
              <SelectorWrapper className="p-2 bg-white">
                <Button variant="gray" className="h-6 gap-1 text-sm bg-silver-gray text-333333 hover:bg-silver-gray/90 px-2">
                  <AvatarPlaceholder className="text-[#3b7010] bg-[#d6f5bc]" name={fieldMetadataItem?.name} />
                  {fieldMetadataItem?.name}
                </Button>
              </SelectorWrapper>
            </SelectorWrapper>
          </SelectorWrapper>

          <SelectorWrapper resetFlex className="grid grid-cols-2 gap-3">
            <SelectField options={[]} label="Relation type" />
            <SelectField options={[]} label="Object destination" />
            <InputField
              label="Field on Timeline Activities"
              startContent={(
                <SelectorWrapperIcon className="size-8 border flex-shrink-0">
                  <Icon24Hours size={18} />
                </SelectorWrapperIcon>
              )}
              placeholder="Employees"
              className="h-8"
              classWapper="flex-1 col-span-2 [&>div]:flex [&>div]:items-center  [&>div]:gap-2"
            />
          </SelectorWrapper>
        </SelectorListWrapper> */}
      </HeadingForm>
      <HeadingForm title="Description" description="The description of this field">
        <TextAreaField placeholder="Write a description" rows={3} value={fieldMetadataItem?.description ?? ''} onChange={() => {}} />
      </HeadingForm>
      <HeadingForm title="Danger zone" description="Deactivate object" classNameContent="space-y-5">
        <Button variant="outline" styleBtn="outline-destructive" size="sm">
          <IconArchive size={16} />
          Deactivate
        </Button>
      </HeadingForm>
    </HeadingForm>
  );
};

export default FieldObject;
