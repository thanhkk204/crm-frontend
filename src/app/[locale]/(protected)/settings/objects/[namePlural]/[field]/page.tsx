'use client';

import { InputField } from '@/components/custom-fields/text-field/input-field';
import TextAreaField from '@/components/custom-fields/text-field/textarea-field';
import SettingsDataModelFieldSettingsFormCard from '@/components/settings/objects/settings-data-model-field-settings-form-card';
import { Button } from '@/components/shadcn-ui/button';
import HeadingForm from '@/components/ui/heading-form';
import IconsPopover from '@/components/ui/icons-popover';
import { useObjectItemsProvider } from '@/contexts/object-items-provider';
import { IconArchive } from '@tabler/icons-react';
import { useParams } from 'next/navigation';

const FieldObject = () => {
  const { namePlural, field } = useParams<{ namePlural: string; field: string }>();
  const { handleFindObjItems } = useObjectItemsProvider();
  const currentObjItem = handleFindObjItems(namePlural ?? '');
  const fieldMetadataItem = currentObjItem?.fields?.find(item => item?.name === field);
  return (
    <HeadingForm title={fieldMetadataItem?.label} classNameHeading="text-xl" classNameContent="space-y-5">
      <HeadingForm title="Icon and Name" description="The name and icon of this field" classNameContent="flex items-center gap-2 w-full">
        <IconsPopover
          selectedIconKey={fieldMetadataItem?.icon ?? ''}
        />
        <InputField placeholder="Employees" className="h-8" classWapper="flex-1" value={fieldMetadataItem?.label ?? ''} onChange={() => {}} />
      </HeadingForm>
      <HeadingForm title="Values" description="The values of this field">
        <SettingsDataModelFieldSettingsFormCard fieldMetadataItem={fieldMetadataItem} objectMetadataItem={currentObjItem} />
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
