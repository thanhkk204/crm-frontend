import type { FC } from 'react';
import type { SettingsDataModelFieldSettingsFormCardProps } from './settings-data-model-field-settings-form-card';
import CheckboxField from '@/components/custom-fields/control-field/checkbox-field';
import { FieldMetadataType } from '@/generated/graphql';

type SettingsDataModelFieldPreviewFormProps = Pick<SettingsDataModelFieldSettingsFormCardProps, 'fieldMetadataItem' | 'objectMetadataItem'> & {};

const SettingsDataModelFieldPreviewForm: FC<SettingsDataModelFieldPreviewFormProps> = ({ fieldMetadataItem }) => {
  const value = fieldMetadataItem?.defaultValue;
  return (
    <div>
      {fieldMetadataItem?.type === FieldMetadataType.BOOLEAN && (
        <CheckboxField
          classNameWapper="text-999999"
          disabled
          label={value ? 'True' : 'False'}
          checked={fieldMetadataItem?.defaultValue}
        />
      )}
    </div>
  );
};

export default SettingsDataModelFieldPreviewForm;
