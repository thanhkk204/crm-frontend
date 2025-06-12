import type { FieldMetadataItem } from '@/types/graphql';
import type { settingsDataModelFieldDateFormSchema } from '@/validations/settings-data-model-field-date-form-schema';
import type { z } from 'zod';
import { SelectField } from '@/components/custom-fields/select-field';
import { SelectorWithIcon } from '@/components/ui/selector';
import { FieldDateDisplayFormat } from '@/types/record-fields/FieldMetadata';
import { getDisplayFormatLabel } from '@/utils/date/get-display-format-label';
import { IconSlash } from '@tabler/icons-react';
import { useMemo } from 'react';
import SelectorDefaultBox from '../../default/selector-default-box';

export type SettingsDataModelFieldDateFormValues = z.infer<
  typeof settingsDataModelFieldDateFormSchema
>;

type SettingsDataModelFieldDateFormProps = {
  disabled?: boolean;
  fieldMetadataItem?: Pick<FieldMetadataItem, 'settings'>;
};

export const SettingsDataModelFieldDateForm = ({
  disabled,
}: SettingsDataModelFieldDateFormProps) => {
  console.warn('🚀 ~ disabled:', disabled);

  const OPTIONS = useMemo(() => {
    return Object.keys(FieldDateDisplayFormat).map((key) => {
      return {
        label: getDisplayFormatLabel(key as FieldDateDisplayFormat),
        value: key as FieldDateDisplayFormat,
      };
    });
  }, []);

  return (
    <>
      <SelectorDefaultBox
        icon={<IconSlash size={19} className="text-666666" />}
        title="Display Format"
        description="Choose the format used to display date value"
      >
        <SelectField
          selected={FieldDateDisplayFormat.RELATIVE}
          classWapper="w-[150px]"
          options={OPTIONS}
          name="curreny"
          placeholder="Select"
          hiddenInput
          renderValue={(item) => {
            const Icon = (item as any)?.Icon;
            return <SelectorWithIcon className="text-333333" title={item?.label} icon={<>{Icon && <Icon size={16} />}</>} />;
          }}
        />
      </SelectorDefaultBox>
    </>
  );
};
