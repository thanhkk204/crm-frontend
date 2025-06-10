'use client';

import { InputField } from '@/components/custom-fields/text-field/input-field';
import HeadingForm from '@/components/ui/heading-form';
import { SelectorWrapperIcon } from '@/components/ui/selector';
import { useObjectItemsProvider } from '@/contexts/object-items-provider';
import { Icon24Hours } from '@tabler/icons-react';
import { useParams } from 'next/navigation';

const FieldObject = () => {
  const { namePlural, field } = useParams<{ namePlural: string; field: string }>();
  const { handleFindObjItems } = useObjectItemsProvider();
  const currentObjItem = handleFindObjItems(namePlural ?? '');
  const currentFindField = currentObjItem?.fields?.find(item => item?.name === field);
  return (
    <HeadingForm title={currentFindField?.label} classNameHeading="text-xl" classNameContent="space-y-5">
      <HeadingForm title="Icon and Name" description="The name and icon of this field" classNameContent="flex items-center gap-3 w-full">
        <SelectorWrapperIcon>
          <Icon24Hours />
        </SelectorWrapperIcon>
        <InputField placeholder="Employees" className="h-8" classWapper="flex-1" />
      </HeadingForm>
      <HeadingForm title="Values" description="The values of this field"></HeadingForm>
      <HeadingForm title="Description" description="The description of this field"></HeadingForm>
      <HeadingForm title="Danger zone" description="Deactivate this field"></HeadingForm>
    </HeadingForm>
  );
};

export default FieldObject;
