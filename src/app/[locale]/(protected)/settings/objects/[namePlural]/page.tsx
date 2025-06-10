'use client';
import { SelectField } from '@/components/custom-fields/select-field';
import { InputField } from '@/components/custom-fields/text-field/input-field';
import { InputFilter } from '@/components/custom-fields/text-field/input-filter';
import TextAreaField from '@/components/custom-fields/text-field/textarea-field';
import ReactTableGridCustom from '@/components/react-table-grid-custom';
import StatusObject from '@/components/settings/objects/status-object';
import { Button } from '@/components/shadcn-ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/shadcn-ui/tabs';
import AvatarPlaceholder from '@/components/ui/avatar-placeholder';
import HeadingForm from '@/components/ui/heading-form';
import IconMapping from '@/components/ui/icon-mapping';
import { SelectorListWrapper, SelectorWithIcon, SelectorWrapper, SelectorWrapperIcon } from '@/components/ui/selector';
import { columnTableObjectFields } from '@/configs/columns/object';
import { dynamicPaths } from '@/configs/dynamic-paths';
import { useFieldMetadataItem } from '@/hooks/object-metadata/use-field-metadata-item';
import { useObjectMetadataComponent } from '@/hooks/object-metadata/use-object-metadata-component';
import { formatReplaceKey } from '@/utils/join-url';
import { useParams, useRouter } from 'next/navigation';
import { useMemo } from 'react';

const ObjectNamePlural = () => {
  const router = useRouter();
  const { namePlural } = useParams<{ namePlural: string }>();
  const { objectMetadataItem } = useObjectMetadataComponent({ namePlural });
  const { activateMetadataField, deactivateMetadataField } = useFieldMetadataItem();
  const newFields = useMemo(() => objectMetadataItem?.fields?.filter(item => !item?.isSystem), [objectMetadataItem?.fields]);

  const newColumnTableNamePlural = useMemo(() =>
    columnTableObjectFields({ activateMetadataField, deactivateMetadataField, currentMetadata: objectMetadataItem }), [activateMetadataField, deactivateMetadataField, objectMetadataItem]);

  return (
    <HeadingForm
      className="[&>:first-child]:flex [&>:first-child]:flex-row [&>:first-child]:items-center [&>:first-child]:gap-2"
      classNameHeading="text-xl"
      title={objectMetadataItem?.labelPlural}
      // description={<StatusObject isActive={objectMetadataItem?.isActive} isCustom={objectMetadataItem?.isCustom} />}
    >
      <Tabs defaultValue="fields">
        <TabsList>
          <TabsTrigger value="fields">Fields</TabsTrigger>
          <TabsTrigger value="settings">Settings</TabsTrigger>
        </TabsList>

        <TabsContent value="fields">
          <HeadingForm title="Fields" description="Customise the fields available in the Company views." classNameContent="space-y-5">
            <InputFilter name="search" placeholder="Search a field..." />

            <ReactTableGridCustom
              hiddenSTT
              hiddenPagination
              columns={newColumnTableNamePlural}
              data={newFields ?? []}
              total={newFields?.length}
              onCellClick={({ row: { name } }) => {
                router.push(formatReplaceKey(dynamicPaths.settingObjectsField, objectMetadataItem?.namePlural ?? '', name));
              }}
            />
          </HeadingForm>
        </TabsContent>

        <TabsContent value="settings" className="space-y-5">
          <HeadingForm title="About" description="Name in both singular (e.g., 'Invoice') and plural (e.g., 'Invoices') forms." classNameContent="space-y-5">
            <div className="grid grid-cols-[2rem_1fr_1fr] gap-2">
              <SelectorWrapperIcon className="h-8 flex-shrink-0 w-full">
                <IconMapping size={16} icon={objectMetadataItem?.icon as any} />
              </SelectorWrapperIcon>
              <InputField name="ss" value={objectMetadataItem?.labelSingular ?? ''} placeholder="Singular" className="h-8" />
              <InputField name="ss" value={objectMetadataItem?.labelPlural ?? ''} placeholder="Plural" className="h-8" />
              <TextAreaField name="ss" value={objectMetadataItem?.description ?? ''} placeholder="Write a description" classWapper="col-span-3" />
            </div>
          </HeadingForm>

          <HeadingForm title="Options" description="Choose the fields that will identify your records" classNameContent="space-y-5">
            <SelectorListWrapper>
              <SelectorWrapper resetFlex>
                <h2 className="text-sm font-medium text-[#cccccc] mb-3">Preview</h2>

                <SelectorWrapper className="p-2 space-y-2" resetFlex>
                  <div className="flex justify-between items-center gap-1">
                    <SelectorWithIcon icon={<IconMapping icon={objectMetadataItem?.icon as any} size={18} />} title={objectMetadataItem?.labelSingular} />

                    <StatusObject isActive={objectMetadataItem?.isActive} isCustom={objectMetadataItem?.isCustom} />
                  </div>
                  <SelectorWrapper className="p-2 bg-white">
                    <Button variant="gray" className="h-6 gap-1 text-sm bg-silver-gray text-deep-smoke-gray hover:bg-silver-gray/90 px-2">
                      <AvatarPlaceholder className="text-[#3b7010] bg-[#d6f5bc]" name={objectMetadataItem?.labelSingular?.[0]} />
                      {objectMetadataItem?.labelSingular}
                    </Button>
                  </SelectorWrapper>
                </SelectorWrapper>
              </SelectorWrapper>

              <SelectorWrapper className="p-3 grid grid-cols-2 gap-3">
                <SelectField options={[]} name="ss" label="Record label" disabled />
                <SelectField options={[]} name="ss" label="Record image" disabled />
              </SelectorWrapper>
            </SelectorListWrapper>
          </HeadingForm>

          <HeadingForm title="Danger zone" description="Deactivate object" classNameContent="space-y-5">
            <Button variant="outline" styleBtn="outline-destructive" size="sm">Deactivate</Button>
          </HeadingForm>
        </TabsContent>
      </Tabs>
    </HeadingForm>
  );
};

export default ObjectNamePlural;
