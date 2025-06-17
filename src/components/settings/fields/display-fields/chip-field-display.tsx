import { Button } from '@/components/shadcn-ui/button';
import AvatarPlaceholder from '@/components/ui/avatar-placeholder';
import { useFieldObjectSettingProvider } from '@/contexts/field-object-setting-provider';

const ChipFieldDisplay = () => {
  const { fieldDefinition: { metadata: { objectMetadataNameSingular } } } = useFieldObjectSettingProvider();
  return (
    <Button variant="gray" className="h-6 gap-1 text-sm bg-silver-gray text-333333 hover:bg-silver-gray/90 p-1 capitalize">
      <AvatarPlaceholder className="text-[#3b7010] bg-[#d6f5bc] uppercase" name={objectMetadataNameSingular} />
      {objectMetadataNameSingular}
    </Button>
  );
};

export default ChipFieldDisplay;
