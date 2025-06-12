import type { FC, PropsWithChildren } from 'react';
import type { SettingsDataModelFieldSettingsFormCardProps } from './settings-data-model-field-settings-form-card';
import IconMapping from '@/components/ui/icon-mapping';
import { SelectorWithIcon, SelectorWrapper } from '@/components/ui/selector';
import SettingsDataModelFieldPreviewForm from './settings-data-model-field-preview';
import StatusObject from './status-object';

type SettingsDataModelFieldPreviewCardProps = Pick<SettingsDataModelFieldSettingsFormCardProps, 'fieldMetadataItem' | 'objectMetadataItem'> & {} & PropsWithChildren;

const SettingsDataModelFieldPreviewCard: FC<SettingsDataModelFieldPreviewCardProps> = ({ objectMetadataItem, fieldMetadataItem, children }) => {
  return (
    <>
      <div className="flex justify-between items-center gap-1">
        <SelectorWithIcon
          className="text-333333"
          icon={<IconMapping icon={objectMetadataItem?.icon as any} size={18} />}
          title={objectMetadataItem?.labelSingular ?? ''}
        />

        <StatusObject isActive={objectMetadataItem?.isActive} isCustom={objectMetadataItem?.isCustom} />

      </div>
      <SelectorWrapper className="p-2 bg-white">
        {children || (
          <>
            <SelectorWithIcon className="gap-1" icon={<IconMapping icon={fieldMetadataItem?.icon as any} size={18} />} title={`${fieldMetadataItem?.label}:`} />
            <SettingsDataModelFieldPreviewForm fieldMetadataItem={fieldMetadataItem} />
          </>
        )}

      </SelectorWrapper>
    </>
  );
};

export default SettingsDataModelFieldPreviewCard;
