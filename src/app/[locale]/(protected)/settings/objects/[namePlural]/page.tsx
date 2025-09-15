'use client';
import { useParams } from 'next/navigation';
import StatusObject from '@/components/settings/objects/status-object';
import TabObjectFields from '@/components/settings/objects/tabs/tab-object-fields';
import TabObjectSetting from '@/components/settings/objects/tabs/tab-object-settings';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/shadcn-ui/tabs';
import HeadingForm from '@/components/ui/heading-form';
import { useObjectMetadataComponent } from '@/hooks/object-metadata/use-object-metadata-component';

const ObjectNamePlural = () => {
  const { namePlural } = useParams<{ namePlural: string }>();
  const { objectMetadataItem } = useObjectMetadataComponent({ namePlural });

  return (
    <HeadingForm
      className="[&>:first-child]:flex [&>:first-child]:flex-row [&>:first-child]:items-center [&>:first-child]:gap-2"
      classNameHeading="text-xl"
      title={objectMetadataItem?.labelPlural}
      endContentHeading={(
        <StatusObject
          isActive={objectMetadataItem?.isActive}
          isCustom={objectMetadataItem?.isCustom}
        />
      )}
    >
      <Tabs defaultValue="fields">
        <TabsList>
          <TabsTrigger value="fields">Fields</TabsTrigger>
          <TabsTrigger value="settings">Settings</TabsTrigger>
        </TabsList>

        <TabsContent value="fields">
          <TabObjectFields objectMetadataItem={objectMetadataItem} />
        </TabsContent>

        <TabsContent value="settings" className="space-y-5">
          <TabObjectSetting objectMetadataItem={objectMetadataItem} />
        </TabsContent>
      </Tabs>
    </HeadingForm>
  );
};

export default ObjectNamePlural;
